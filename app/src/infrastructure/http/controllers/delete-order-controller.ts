// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';

import {
  ApplicationError,
  InternalServerError,
  ValidationError,
} from '../../../domain/errors/application-errors';
import { DeleteOrderUseCase } from '../../../domain/ports/order-use-cases';

// Adaptador HTTP delgado: extrae el identificador, delega en el caso de uso y traduce el resultado.
export class DeleteOrderController {
  constructor(private readonly deleteOrderUseCase: DeleteOrderUseCase) {}

  public async handle(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  // Alias de compatibilidad para el enrutador; todos delegan en handle.
  public async delete(req: Request, res: Response): Promise<void> {
    await this.handle(req, res);
  }

  public async handleDelete(req: Request, res: Response): Promise<void> {
    await this.handle(req, res);
  }

  private extractOrderId(req: Request): string {
    const candidate: unknown = req.params?.id;

    if (typeof candidate !== 'string' || candidate.trim().length === 0) {
      throw new ValidationError('The order id path parameter is required.');
    }

    return candidate.trim();
  }

  private sendError(res: Response, error: unknown): void {
    if (res.headersSent) {
      res.end();
      return;
    }

    const applicationError =
      error instanceof ApplicationError ? error : new InternalServerError();
    const responseBody = applicationError.toResponseBody();

    res.statusCode = applicationError.statusCode;
    res.json(responseBody);
  }
}

export type DeleteOrderHttpController = DeleteOrderController;
export type DeleteOrderHandler = DeleteOrderController;