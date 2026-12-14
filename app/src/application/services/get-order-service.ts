// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  OrderNotFoundError,
  ValidationError,
} from '../../domain/errors/application-errors';
import { Order } from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { GetOrderUseCase } from '../../domain/ports/order-use-cases';
import { OrderValidationError } from './create-order-service';

export class GetOrderService implements GetOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(id: string): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }
}

export {
  OrderNotFoundError,
  OrderValidationError,
  ValidationError,
};

export default GetOrderService;