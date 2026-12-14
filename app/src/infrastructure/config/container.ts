import { CreateOrderService } from '../../application/services/create-order-service';
import { DeleteOrderService } from '../../application/services/delete-order-service';
import { GetOrderService } from '../../application/services/get-order-service';
import { UpdateOrderService } from '../../application/services/update-order-service';
import { OrderRepository } from '../../domain/ports/order-repository';
import { CreateOrderController } from '../http/controllers/create-order-controller';
import { DeleteOrderController } from '../http/controllers/delete-order-controller';
import { OrderDetailController } from '../http/controllers/order-detail-controller';
import { createDynamoDbClient } from '../persistence/dynamodb-client';
import type { DynamoDbClient } from '../persistence/dynamodb-client';
import { DynamoOrderRepository } from '../persistence/dynamo-order-repository';
import type { Env } from './env';

export interface OrderHttpControllers {
  createOrderController: CreateOrderController;
  orderDetailController: OrderDetailController;
  deleteOrderController: DeleteOrderController;
}

export interface OrderUseCases {
  createOrder: CreateOrderService;
  getOrder: GetOrderService;
  updateOrder: UpdateOrderService;
  deleteOrder: DeleteOrderService;
}

export interface AppContainer {
  env: Env;
  dynamoDbClient: DynamoDbClient;
  orderRepository: OrderRepository;
  useCases: OrderUseCases;
  controllers: OrderHttpControllers;
}

export type Container = AppContainer;

// Composición raíz: aquí se conectan puertos y adaptadores sin lógica de negocio.
// Cada pieza se instancia una sola vez y se consume desde useCases o controllers.
export function createContainer(env: Env = resolveEnvironment()): AppContainer {
  const dynamoDbClient = createDynamoClient(env);
  const orderRepository: OrderRepository = new DynamoOrderRepository(
    dynamoDbClient,
    env,
  );

  const useCases: OrderUseCases = {
    createOrder: new CreateOrderService(orderRepository),
    getOrder: new GetOrderService(orderRepository),
    updateOrder: new UpdateOrderService(orderRepository),
    deleteOrder: new DeleteOrderService(orderRepository),
  };

  const controllers: OrderHttpControllers = {
    createOrderController: new CreateOrderController(useCases.createOrder),
    orderDetailController: new OrderDetailController(
      useCases.getOrder,
      useCases.updateOrder,
    ),
    deleteOrderController: new DeleteOrderController(useCases.deleteOrder),
  };

  return {
    env,
    dynamoDbClient,
    orderRepository,
    useCases,
    controllers,
  };
}

export const buildContainer = createContainer;
export const createAppContainer = createContainer;
export default createContainer;

let sharedContainer: AppContainer | undefined;

export function getContainer(): AppContainer {
  if (!sharedContainer) {
    sharedContainer = createContainer();
  }

  return sharedContainer;
}

// El arranque no depende de DynamoDB: si el cliente no puede crearse, se difiere.
function createDynamoClient(env: Env): DynamoDbClient {
  const factory = createDynamoDbClient as unknown as (
    configuration?: Env,
  ) => DynamoDbClient;

  try {
    return factory(env);
  } catch (error) {
    console.error(
      '[container] DynamoDB client could not be created eagerly; a deferred client will be used.',
      error,
    );

    return createDeferredDynamoClient(env);
  }
}

function createDeferredDynamoClient(env: Env): DynamoDbClient {
  let resolved: DynamoDbClient | undefined;

  const resolveClient = (): DynamoDbClient => {
    if (!resolved) {
      const factory = createDynamoDbClient as unknown as (
        configuration?: Env,
      ) => DynamoDbClient;
      resolved = factory(env);
    }

    return resolved;
  };

  return {
    send: (command: unknown) => resolveClient().send(command),
  } as unknown as DynamoDbClient;
}

// Valores locales por defecto: la ausencia de variables no impide levantar la API.
export function resolveEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): Env {
  const port = parsePort(source.PORT, 3000);
  const region =
    firstNonEmpty(source.AWS_REGION, source.AWS_DEFAULT_REGION) ?? 'us-east-1';
  const tableName =
    firstNonEmpty(
      source.ORDERS_TABLE,
      source.DYNAMODB_TABLE,
      source.TABLE_NAME,
    ) ?? 'orders';
  const endpoint = firstNonEmpty(
    source.DYNAMODB_ENDPOINT,
    source.AWS_ENDPOINT_URL,
  );

  const environment = {
    nodeEnv: source.NODE_ENV ?? 'development',
    port,
    region,
    awsRegion: region,
    tableName,
    ordersTableName: tableName,
    dynamodbTableName: tableName,
    endpoint,
    dynamodbEndpoint: endpoint,
    dynamodb: {
      region,
      tableName,
      endpoint,
    },
  };

  return environment as unknown as Env;
}

function firstNonEmpty(
  ...values: Array<string | undefined>
): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function parsePort(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);

  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535
    ? parsed
    : fallback;
}