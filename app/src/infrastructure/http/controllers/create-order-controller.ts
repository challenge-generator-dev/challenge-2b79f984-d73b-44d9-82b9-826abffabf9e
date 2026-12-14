// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';

import {
  OrderAlreadyExistsError,
  OrderValidationError,
} from '../../../application/services/create-order-service';
import {
  ErrorResponse,
  parseCreateOrderRequest,
  toCreateOrderInput,
  toOrderResponse,
} from '../../../application/dto/order-dto';
import {
  ApplicationError,
  ValidationError,
} from '../../../domain/errors/application-errors';
import { CreateOrderInput } from '../../../domain/models/order';
import { CreateOrderUseCase } from '../../../domain/ports/order-use-cases';

export class CreateOrderController {
  constructor(private readonly createOrder: CreateOrderUseCase) {
    if (!createOrder || typeof createOrder.execute !== 'function') {
      throw new TypeError('A CreateOrderUseCase is required.');
    }
  }

  public async handle(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}