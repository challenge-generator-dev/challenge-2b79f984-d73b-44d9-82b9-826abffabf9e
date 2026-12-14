import { Request, Response } from 'express';

import {
  CreateOrderService,
  OrderAlreadyExistsError,
  OrderPersistenceError,
  OrderValidationError,
} from '../application/services/create-order-service';
import { ValidationError } from '../domain/errors/application-errors';
import {
  CreateOrderInput,
  Order,
} from '../domain/models/order';
import { OrderRepository } from '../domain/ports/order-repository';
import { CreateOrderUseCase } from '../domain/ports/order-use-cases';
import { CreateOrderController } from '../infrastructure/http/controllers/create-order-controller';
import {
  DynamoOrderRepository,
} from '../infrastructure/persistence/dynamo-order-repository';
import { DynamoDbClient } from '../infrastructure/persistence/dynamodb-client';

function validInput(): CreateOrderInput {
  return {
    customerId: 'customer-1',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 3, unitPrice: 5 },
    ],
  };
}

function storedOrder(): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    status: 'PENDING',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 3, unitPrice: 5 },
    ],
    total: 36,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
    version: 1,
  };
}

function repositoryDouble(
  overrides: Partial<OrderRepository> = {},
): OrderRepository {
  return {
    create: jest.fn(async (order: Order) => order),
    findById: jest.fn(async () => null),
    update: jest.fn(async (order: Order) => order),
    delete: jest.fn(async () => undefined),
    ...overrides,
  };
}

interface ResponseDouble extends Response {
  status: jest.Mock;
  location: jest.Mock;
  json: jest.Mock;
}

function responseDouble(): ResponseDouble {
  const response = {} as ResponseDouble;
  response.status = jest.fn().mockReturnValue(response);
  response.location = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

function requestWithBody(body: unknown): Request {
  return { body } as Request;
}

describe('CreateOrderService', () => {
  it('crea una orden valida', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);

    const order = await service.execute(validInput());

    expect(order.id).toEqual(expect.any(String));
    expect(order.id.length).toBeGreaterThan(0);
    expect(order.customerId).toBe('customer-1');
    expect(order.status).toBe('PENDING');
    expect(order.total).toBe(36);
    expect(order.version).toBe(1);
    expect(order.createdAt).toBe(order.updatedAt);
    expect(Number.isNaN(Date.parse(order.createdAt))).toBe(false);
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledWith(order);
  });

  it('rechaza una orden sin items', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);

    await expect(
      service.execute({ customerId: 'customer-1', items: [] }),
    ).rejects.toBeInstanceOf(OrderValidationError);

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('rechaza cantidades no positivas', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);
    const input = validInput();
    input.items[0].quantity = 0;

    await expect(service.execute(input)).rejects.toBeInstanceOf(
      ValidationError,
    );

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('no confirma la creacion si falla la persistencia', async () => {
    const cause = new Error('connection refused');
    const repository = repositoryDouble({
      create: jest.fn(async () => {
        throw cause;
      }),
    });
    const service = new CreateOrderService(repository);

    await expect(service.execute(validInput())).rejects.toMatchObject({
      name: 'OrderPersistenceError',
      originalError: cause,
    });
  });
});

describe('DynamoOrderRepository', () => {
  it('persiste una orden nueva con condicion de no existencia', async () => {
    const send = jest.fn(async () => ({}));
    const client = { send } as unknown as DynamoDbClient;
    const repository = new DynamoOrderRepository(client, 'orders-test');
    const order = storedOrder();

    await expect(repository.create(order)).resolves.toEqual(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as {
      input: Record<string, unknown>;
    };

    expect(command.input.TableName).toBe('orders-test');
    expect(command.input.ConditionExpression).toBe(
      'attribute_not_exists(id)',
    );
    expect(command.input.Item).toMatchObject({
      id: order.id,
      customerId: order.customerId,
      status: 'PENDING',
      total: 36,
      version: 1,
    });
  });

  it('traduce una colision de identificador', async () => {
    const conditionalError = new Error('conditional write rejected');
    conditionalError.name = 'ConditionalCheckFailedException';
    const send = jest.fn(async () => {
      throw conditionalError;
    });
    const repository = new DynamoOrderRepository(
      { send } as unknown as DynamoDbClient,
      'orders-test',
    );

    await expect(repository.create(storedOrder())).rejects.toBeInstanceOf(
      OrderAlreadyExistsError,
    );
  });

  it('traduce una indisponibilidad de DynamoDB', async () => {
    const cause = new Error('socket timeout');
    const send = jest.fn(async () => {
      throw cause;
    });
    const repository = new DynamoOrderRepository(
      { send } as unknown as DynamoDbClient,
      'orders-test',
    );

    await expect(repository.get('order-1')).rejects.toBeInstanceOf(
      OrderPersistenceError,
    );

    await expect(repository.get('order-1')).rejects.toMatchObject({
      originalError: cause,
    });
  });
});

describe('CreateOrderController', () => {
  it('responde 201 al crear una orden', async () => {
    const order = storedOrder();
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => order),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(requestWithBody(validInput()), response);

    expect(useCase.execute).toHaveBeenCalledTimes(1);
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.location).toHaveBeenCalledWith('/orders/order-1');
    expect(response.json).toHaveBeenCalledWith({
      id: 'order-1',
      customerId: 'customer-1',
      status: 'PENDING',
      items: order.items,
      total: 36,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      version: 1,
    });
  });

  it('responde 400 ante una peticion malformada', async () => {
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => storedOrder()),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(
      requestWithBody({ customerId: 'customer-1', items: [] }),
      response,
    );

    expect(useCase.execute).not.toHaveBeenCalled();
    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({
      code: expect.any(String),
      message: expect.any(String),
    });
  });

  it('responde 409 ante un identificador duplicado', async () => {
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => {
        throw new OrderAlreadyExistsError('order-1');
      }),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(requestWithBody(validInput()), response);

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({
      code: 'ORDER_ALREADY_EXISTS',
      message: expect.any(String),
    });

    const body = response.json.mock.calls[0][0] as Record<string, unknown>;
    expect(body).not.toHaveProperty('stack');
    expect(body).not.toHaveProperty('originalError');
  });
});