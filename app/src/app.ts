import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import {
  ErrorResponse,
  HealthResponse,
} from './application/dto/order-dto';
import { AppContainer } from './infrastructure/config/container';
import { errorHandler } from './infrastructure/http/middleware/error-handler';
import { createOrderRoutes } from './infrastructure/http/routes/order-routes';

// La capa HTTP se limita a componer adaptadores; las reglas de negocio permanecen fuera de Express.
export function createApp(container: AppContainer): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb', strict: true }));
  app.use((_request, response, next) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  app.get('/health', (_request, response) => {
    const health: HealthResponse = { status: 'ok' };
    response.status(200).json(health);
  });

  app.use('/orders', createOrderRoutes(container.controllers));

  app.use((request, response) => {
    const body: ErrorResponse = {
      code: 'ROUTE_NOT_FOUND',
      message: `No route matches ${request.method} ${request.originalUrl}.`,
    };
    response.status(404).json(body);
  });

  app.use(
    (
      error: unknown,
      request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      errorHandler(error, request, response, next);
    },
  );

  return app;
}

export const buildApp = createApp;
export const createApplication = createApp;