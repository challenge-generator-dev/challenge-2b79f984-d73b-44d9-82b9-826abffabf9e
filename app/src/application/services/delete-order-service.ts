// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  NotFoundError,
  OrderDeletionNotAllowedError,
} from '../../domain/errors/application-errors';
import { OrderStatus } from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { DeleteOrderUseCase } from '../../domain/ports/order-use-cases';

// Estados desde los que la política del dominio permite eliminar una orden.
const DELETABLE_STATUSES: readonly OrderStatus[] = ['PENDING', 'CANCELLED'];

// Caso de uso de eliminación. El método execute cumple el contrato del puerto
// DeleteOrderUseCase y es el único punto donde vive la lógica de borrado.
export class DeleteOrderService implements DeleteOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeOrderId(orderId: string): string {
    if (typeof orderId !== 'string' || orderId.trim().length === 0) {
      throw new NotFoundError('The order identifier is required.');
    }

    return orderId.trim();
  }
}