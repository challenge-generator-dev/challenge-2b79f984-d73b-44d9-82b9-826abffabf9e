// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';
import {
  ErrorResponse,
  OrderResponse,
  parseUpdateOrderRequest,
  toOrderResponse,
  toUpdateOrderInput,
} from '../../../application/dto/order-dto';
import {
  ApplicationError,
  InternalServerError,
} from '../../../domain/errors/application-errors';
import { Order, UpdateOrderInput } from '../../../domain/models/order';
import {
  GetOrderUseCase,
  UpdateOrderUseCase,
} from '../../../domain/ports/order-use-cases';

export interface UpdateOrderDetailPort {
  execute(
    orderId: string,
    input: UpdateOrderInput,
    expectedVersion?: number,
  ): Promise<Order>;
}

export type GetOrderPort = GetOrderUseCase;
export type UpdateOrderPort = UpdateOrderDetailPort;
export type GetOrder = GetOrderPort;
export type UpdateOrder = UpdateOrderPort;
export type DeclaredUpdateOrderUseCase = UpdateOrderUseCase;

export class OrderDetailController {
  constructor(
    private readonly getOrderUseCase: GetOrderPort,
    private readonly updateOrderUseCase: UpdateOrderPort,
  ) {}

  public async get(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): get');
  }

  public async patch(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): patch');
  }

  public async put(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): put');
  }

  public async handleGet(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handleGet');
  }

  public async handlePatch(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handlePatch');
  }

  public async handleUpdate(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handleUpdate');
  }

  public async getOrder(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): getOrder');
  }

  public async updateOrder(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): updateOrder');
  }

  public async replaceOrderCompatibility(
    req: Request,
    res: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): replaceOrderCompatibility');
  }

  private extractOrderId(req: Request): string {
    throw new Error('TODO(reto): extractOrderId');
  }

  private sendOrder(
    res: Response,
    statusCode: number,
    order: Order,
  ): void {
    throw new Error('TODO(reto): sendOrder');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}

export default OrderDetailController;