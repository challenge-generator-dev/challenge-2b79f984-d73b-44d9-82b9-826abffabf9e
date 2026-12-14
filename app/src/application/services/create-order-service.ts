// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import {
  ApplicationError,
  ValidationError,
} from '../../domain/errors/application-errors';
import {
  CreateOrderData,
  CreateOrderInput,
  Order,
  OrderItem,
  OrderStatus,
} from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { CreateOrderUseCase } from '../../domain/ports/order-use-cases';

export class OrderValidationError extends ValidationError {
  constructor(message: string, details?: unknown) {
    super(message, details);
    this.name = 'OrderValidationError';
  }
}

export class OrderPersistenceError extends ApplicationError {
  public readonly originalError?: unknown;

  constructor(
    message = 'The order could not be persisted.',
    originalError?: unknown,
  ) {
    super(500, 'ORDER_PERSISTENCE_ERROR', message);
    this.name = 'OrderPersistenceError';
    this.originalError = originalError;
  }
}

export class OrderAlreadyExistsError extends ApplicationError {
  constructor(orderId?: string) {
    super(
      409,
      'ORDER_ALREADY_EXISTS',
      orderId
        ? `An order with id ${orderId} already exists.`
        : 'The order already exists.',
    );
    this.name = 'OrderAlreadyExistsError';
  }
}

export class CreateOrderService implements CreateOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {
    if (
      !orderRepository ||
      typeof orderRepository.create !== 'function'
    ) {
      throw new TypeError('An OrderRepository with a create operation is required.');
    }
  }

  public async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private buildNewOrder(input: CreateOrderData): Order {
    throw new Error('TODO(reto): buildNewOrder');
  }

  private normalizeItem(candidate: unknown, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private calculateTotal(items: readonly OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}