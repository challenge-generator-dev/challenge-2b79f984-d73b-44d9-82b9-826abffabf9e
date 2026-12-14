// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  InvalidOrderStateTransitionError,
  OrderNotFoundError,
  ValidationError,
  VersionConflictError,
} from '../../domain/errors/application-errors';
import {
  isOrderStatus,
  Order,
  OrderItem,
  OrderStatus,
  UpdateOrderData,
  UpdateOrderInput,
} from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { UpdateOrderUseCase } from '../../domain/ports/order-use-cases';
import { OrderValidationError } from './create-order-service';

export class UpdateOrderService implements UpdateOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(
    id: string,
    changes: UpdateOrderInput,
    expectedVersion?: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private resolveExpectedVersion(
    changes: UpdateOrderData,
    expectedVersion?: number,
  ): number {
    throw new Error('TODO(reto): resolveExpectedVersion');
  }

  private assertTransition(
    currentStatus: OrderStatus,
    nextStatus: OrderStatus,
  ): void {
    throw new Error('TODO(reto): assertTransition');
  }

  private normalizeItems(value: unknown): OrderItem[] {
    throw new Error('TODO(reto): normalizeItems');
  }

  private normalizeItem(candidate: unknown, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private copyItem(item: OrderItem): OrderItem {
    throw new Error('TODO(reto): copyItem');
  }

  private calculateTotal(items: readonly OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}

export {
  InvalidOrderStateTransitionError,
  InvalidOrderStateTransitionError as InvalidOrderTransitionError,
  OrderNotFoundError,
  OrderValidationError,
  ValidationError,
  VersionConflictError,
  VersionConflictError as OrderVersionConflictError,
};

export default UpdateOrderService;