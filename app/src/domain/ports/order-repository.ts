import { Order } from '../models/order';

export interface OrderRepository {
  create(order: Order): Promise<Order>;

  findById(orderId: string): Promise<Order | null>;

  update(order: Order, expectedVersion?: number): Promise<Order>;

  delete(orderId: string, expectedVersion?: number): Promise<void>;
}

export type OrderRepositoryPort = OrderRepository;
export type OrderPersistencePort = OrderRepository;