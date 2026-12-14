import {
  Router,
  type Express,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';

import { CreateOrderController } from '../controllers/create-order-controller';
import { DeleteOrderController } from '../controllers/delete-order-controller';
import { OrderDetailController } from '../controllers/order-detail-controller';

/**
 * Colaboradores HTTP que necesita el router de ordenes. El contenedor de la
 * capa de infraestructura es el unico responsable de construirlos; este
 * modulo solo los conecta con las rutas de Express.
 */
export interface OrderHttpDependencies {
  createOrderController: CreateOrderController;
  orderDetailController: OrderDetailController;
  deleteOrderController: DeleteOrderController;
}

type RouteHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
) => void | Promise<void>;

const ORDERS_BASE_PATH = '/orders';

const DELETE_HANDLER_METHODS = ['handle', 'delete', 'handleDelete'] as const;

/**
 * Envuelve un handler para que los rechazos asincronos lleguen al middleware
 * de errores de Express en lugar de quedar como promesas sin manejar.
 */
function asyncHandler(handler: RouteHandler): RequestHandler {
  return (request, response, next): void => {
    try {
      Promise.resolve(handler(request, response, next)).catch(next);
    } catch (error) {
      next(error);
    }
  };
}

function isOrderHttpDependencies(
  value: unknown,
): value is OrderHttpDependencies {
  return (
    typeof value === 'object' &&
    value !== null &&
    'createOrderController' in value &&
    'orderDetailController' in value &&
    'deleteOrderController' in value
  );
}

/**
 * Resuelve por nombre el metodo publico de un controlador. Permite que el
 * router tolere adaptadores con distinta convencion de nombre sin acoplarse
 * a una implementacion concreta.
 */
function resolveHandler(
  controller: unknown,
  methodNames: readonly string[],
): RouteHandler | null {
  if (controller === null || controller === undefined) {
    return null;
  }

  const candidate = controller as Record<string, unknown>;

  for (const methodName of methodNames) {
    const method = candidate[methodName];

    if (typeof method === 'function') {
      return (method as RouteHandler).bind(controller);
    }
  }

  return null;
}

/**
 * Handler de respaldo para una operacion sin adaptador disponible. Delega el
 * fallo al middleware de errores en lugar de escribir la respuesta aqui.
 */
function unavailableHandler(operation: string): RouteHandler {
  return (_request, _response, next) => {
    next(
      new Error(
        `The ${operation} order endpoint is not available in this deployment.`,
      ),
    );
  };
}

function buildDependencies(
  createOrderController: CreateOrderController,
  orderDetailController?: OrderDetailController,
  deleteOrderController?: DeleteOrderController,
): OrderHttpDependencies {
  if (!orderDetailController || !deleteOrderController) {
    throw new Error(
      'Order detail and delete controllers are required to mount the order routes.',
    );
  }

  return {
    createOrderController,
    orderDetailController,
    deleteOrderController,
  };
}

/**
 * Construye el router con las cinco operaciones REST del contrato:
 * POST /, GET /:id, PATCH /:id, PUT /:id (compatibilidad) y DELETE /:id.
 */
export function createOrderRouter(
  dependencies: OrderHttpDependencies,
): Router {
  if (!isOrderHttpDependencies(dependencies)) {
    throw new Error('Order HTTP dependencies are incomplete.');
  }

  const router = Router();

  const deleteHandler =
    resolveHandler(dependencies.deleteOrderController, DELETE_HANDLER_METHODS) ??
    unavailableHandler('delete');

  router.post(
    '/',
    asyncHandler((request, response) =>
      dependencies.createOrderController.handle(request, response),
    ),
  );

  router.get(
    '/:id',
    asyncHandler((request, response) =>
      dependencies.orderDetailController.get(request, response),
    ),
  );

  router.patch(
    '/:id',
    asyncHandler((request, response) =>
      dependencies.orderDetailController.patch(request, response),
    ),
  );

  router.put(
    '/:id',
    asyncHandler((request, response) =>
      dependencies.orderDetailController.put(request, response),
    ),
  );

  router.delete('/:id', asyncHandler(deleteHandler));

  return router;
}

export const createOrderRoutes = createOrderRouter;
export const createOrdersRouter = createOrderRouter;
export const orderRoutes = createOrderRouter;
export const buildOrderRouter = createOrderRouter;

/**
 * Monta el router bajo /orders y devuelve la aplicacion para encadenar.
 */
export function mountOrderRoutes(
  application: Express,
  dependencies: OrderHttpDependencies,
): Express {
  application.use(ORDERS_BASE_PATH, createOrderRouter(dependencies));
  return application;
}

/**
 * Variante tolerante: acepta el objeto de dependencias o los tres
 * controladores por separado, util para pruebas de integracion.
 */
export function registerOrderRoutes(
  application: Express,
  dependenciesOrController: OrderHttpDependencies | CreateOrderController,
  orderDetailController?: OrderDetailController,
  deleteOrderController?: DeleteOrderController,
): Express {
  const dependencies = isOrderHttpDependencies(dependenciesOrController)
    ? dependenciesOrController
    : buildDependencies(
        dependenciesOrController,
        orderDetailController,
        deleteOrderController,
      );

  application.use(ORDERS_BASE_PATH, createOrderRouter(dependencies));
  return application;
}

export const registerOrdersRoutes = registerOrderRoutes;
export const mountOrdersRoutes = mountOrderRoutes;
export const setupOrderRoutes = mountOrderRoutes;

export default createOrderRouter;