import { Request, Response } from 'express';
import {
  ErrorResponse,
} from '../application/dto/order-dto';
import { OrderValidationError } from '../application/services/create-order-service';
import { GetOrderService } from '../application/services/get-order-service';
import {
  InvalidOrderTransitionError,
  OrderVersionConflictError,
  UpdateOrderService,
} from '../application/services/update-order-service';
import {
  OrderNotFoundError,
} from '../domain/errors/application-errors';
import {
  Order,
  UpdateOrderInput,
} from '../domain/models/order';
import { OrderRepository } from '../domain/ports/order-repository';
import { GetOrderUseCase } from '../domain/ports/order-use-cases';
import {
  OrderDetailController,
  UpdateOrderDetailPort,
} from '../infrastructure/http/controllers/order-detail-controller';

function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    status: 'PENDING',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPrice: 10,
      },
    ],
    total: 20,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    version: 1,
    ...overrides,
  };
}

function createOrderRepositoryDouble(): jest.Mocked<OrderRepository> {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

interface ResponseDouble {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(): ResponseDouble {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });
  const response = { status } as unknown as Response;

  return { response, status, json };
}

function createRequest(id: string, body?: unknown): Request {
  return {
    params: { id },
    body,
  } as unknown as Request;
}

describe('GetOrderService', () => {
  it('devuelve una orden existente', async () => {
    const repository = createOrderRepositoryDouble();
    const existingOrder = makeOrder();
    repository.findById.mockResolvedValue(existingOrder);
    const service = new GetOrderService(repository);

    const result = await service.execute('order-1');

    expect(result).toBe(existingOrder);
    expect(repository.findById).toHaveBeenCalledWith('order-1');
  });

  it('rechaza un identificador vacio', async () => {
    const repository = createOrderRepositoryDouble();
    const service = new GetOrderService(repository);

    await expect(service.execute('   ')).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(repository.findById).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new GetOrderService(repository);

    await expect(service.execute('missing-order')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
  });
});

describe('UpdateOrderService', () => {
  it('actualiza una orden y conserva su identidad', async () => {
    const repository = createOrderRepositoryDouble();
    const existingOrder = makeOrder();
    repository.findById.mockResolvedValue(existingOrder);
    repository.update.mockImplementation(async (order: Order) => order);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      items: [
        {
          productId: 'product-2',
          quantity: 2,
          unitPrice: 10,
        },
        {
          productId: 'product-3',
          quantity: 1,
          unitPrice: 5,
        },
      ],
    };

    const result = await service.execute('order-1', changes, 1);

    expect(result.id).toBe(existingOrder.id);
    expect(result.createdAt).toBe(existingOrder.createdAt);
    expect(result.total).toBe(25);
    expect(result.version).toBe(2);
    expect(repository.update).toHaveBeenCalledTimes(1);

    const [persistedOrder, expectedVersion] =
      repository.update.mock.calls[0];

    expect(persistedOrder).toEqual(
      expect.objectContaining({
        id: existingOrder.id,
        createdAt: existingOrder.createdAt,
        total: 25,
        version: 2,
      }),
    );
    expect(expectedVersion).toBe(1);
  });

  it('rechaza una transicion de estado no permitida', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(
      makeOrder({ status: 'DELIVERED', version: 3 }),
    );
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 3,
      status: 'PENDING',
    };

    await expect(
      service.execute('order-1', changes, 3),
    ).rejects.toBeInstanceOf(InvalidOrderTransitionError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente al actualizar', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      status: 'CONFIRMED',
    };

    await expect(
      service.execute('missing-order', changes, 1),
    ).rejects.toBeInstanceOf(OrderNotFoundError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('propaga un conflicto de version', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(makeOrder());
    const conflict = new OrderVersionConflictError(1);
    repository.update.mockRejectedValue(conflict);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      status: 'CONFIRMED',
    };

    await expect(
      service.execute('order-1', changes, 1),
    ).rejects.toBe(conflict);
  });
});

describe('OrderDetailController', () => {
  it('responde 200 al consultar una orden existente', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    const order = makeOrder();
    getOrder.execute.mockResolvedValue(order);
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.get(createRequest('order-1'), response);

    expect(getOrder.execute).toHaveBeenCalledWith('order-1');
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: order.id,
        customerId: order.customerId,
        version: order.version,
      }),
    );
  });

  it('responde 404 al consultar una orden inexistente', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    getOrder.execute.mockRejectedValue(
      new OrderNotFoundError('missing-order'),
    );
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.get(createRequest('missing-order'), response);

    expect(status).toHaveBeenCalledWith(404);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(body).not.toHaveProperty('stack');
  });

  it('responde 200 al actualizar una orden', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    const updatedOrder = makeOrder({
      status: 'CONFIRMED',
      version: 2,
      updatedAt: '2026-01-02T00:00:00.000Z',
    });
    updateOrder.execute.mockResolvedValue(updatedOrder);
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.patch(
      createRequest('order-1', {
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      response,
    );

    expect(updateOrder.execute).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      1,
    );
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: updatedOrder.id,
        status: 'CONFIRMED',
        version: 2,
      }),
    );
  });

  it('responde 409 ante un conflicto de actualizacion', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    updateOrder.execute.mockRejectedValue(
      new OrderVersionConflictError(1),
    );
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.patch(
      createRequest('order-1', {
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      response,
    );

    expect(status).toHaveBeenCalledWith(409);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(body).not.toHaveProperty('stack');
    expect(body).not.toHaveProperty('details');
  });
});