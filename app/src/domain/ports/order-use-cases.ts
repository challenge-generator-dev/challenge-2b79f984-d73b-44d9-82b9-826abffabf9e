import {
  CreateOrderInput,
  Order,
  UpdateOrderInput,
} from '../models/order';

export interface CreateOrderUseCase {
  execute(input: CreateOrderInput): Promise<Order>;
}

export interface GetOrderUseCase {
  execute(orderId: string): Promise<Order>;
}

export interface UpdateOrderUseCase {
  execute(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

export interface DeleteOrderUseCase {
  execute(orderId: string): Promise<void>;
}

export interface OrderUseCases {
  createOrder(input: CreateOrderInput): Promise<Order>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<void>;
}

export type CreateOrderCommand = CreateOrderInput;
export type UpdateOrderCommand = UpdateOrderInput;

export type CreateOrderInputPort = CreateOrderUseCase;
export type GetOrderInputPort = GetOrderUseCase;
export type UpdateOrderInputPort = UpdateOrderUseCase;
export type DeleteOrderInputPort = DeleteOrderUseCase;