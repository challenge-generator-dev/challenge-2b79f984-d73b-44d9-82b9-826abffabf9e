// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
} from '@aws-sdk/lib-dynamodb';

import {
  OrderAlreadyExistsError,
  OrderPersistenceError,
} from '../../application/services/create-order-service';
import {
  ApplicationError,
  VersionConflictError,
} from '../../domain/errors/application-errors';
import {
  Order,
  OrderItem,
  OrderStatus,
} from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { Env } from '../config/env';
import { DynamoDbClient } from './dynamodb-client';

export {
  OrderAlreadyExistsError,
  OrderPersistenceError,
} from '../../application/services/create-order-service';

interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

interface HighLevelDynamoClient {
  put?: (input: unknown) => Promise<unknown>;
  get?: (input: unknown) => Promise<unknown>;
  delete?: (input: unknown) => Promise<unknown>;
  putItem?: (input: unknown) => Promise<unknown>;
  getItem?: (input: unknown) => Promise<unknown>;
  deleteItem?: (input: unknown) => Promise<unknown>;
}

const ORDER_STATUSES: readonly string[] = [
  'PENDING',
  'CONFIRMED',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
];

const CLIENT_CONTAINER_KEYS: readonly string[] = [
  'documentClient',
  'docClient',
  'document',
  'dynamoDbDocumentClient',
  'dynamodbDocumentClient',
  'dynamoDBDocumentClient',
  'client',
  'db',
  'dynamo',
];

const CLIENT_ACCESSORS: readonly string[] = [
  'getDocumentClient',
  'getDocClient',
  'getClient',
  'getDocument',
];

export class DynamoOrderRepository {
  private readonly sender: DynamoCommandSender;
  private readonly tableName: string;

  constructor(dynamoDbClient: DynamoDbClient | object, env?: Env | string);
  constructor(env: Env, dynamoDbClient: DynamoDbClient | object);
  constructor(
    first: DynamoDbClient | Env | object | string,
    second?: DynamoDbClient | Env | object | string,
  ) {
    const firstLooksLikeClient = looksLikeClient(first);
    const client = firstLooksLikeClient ? first : second;
    const configuration = firstLooksLikeClient ? second : first;

    if (!client || typeof client !== 'object') {
      throw new TypeError('A DynamoDB client is required.');
    }

    this.sender = resolveSender(client);
    this.tableName = resolveTableName(configuration);
  }

  public async create(order: Order): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  public async get(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): get');
  }

  public async findById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  public async update(
    order: Order,
    expectedVersion?: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  public async delete(orderId: string): Promise<boolean>;
  public async delete(
    orderId: string,
    expectedVersion?: number,
  ): Promise<void>;
  public async delete(
    orderId: string,
    expectedVersion?: number,
  ): Promise<boolean | void> {
    throw new Error('TODO(reto): delete');
  }

  private toItem(order: Order, version: number): Record<string, unknown> {
    throw new Error('TODO(reto): toItem');
  }

  private toDomain(item: Record<string, unknown>): Order {
    throw new Error('TODO(reto): toDomain');
  }

  private storedItemToDomain(
    candidate: unknown,
    index: number,
    orderId: string,
  ): OrderItem {
    throw new Error('TODO(reto): storedItemToDomain');
  }

  private requiredString(
    value: unknown,
    field: string,
    orderId?: string,
  ): string {
    throw new Error('TODO(reto): requiredString');
  }

  private requiredNumber(
    value: unknown,
    field: string,
    orderId: string,
  ): number {
    throw new Error('TODO(reto): requiredNumber');
  }

  private parseStatus(value: unknown): OrderStatus {
    throw new Error('TODO(reto): parseStatus');
  }

  private asPersistenceError(
    error: unknown,
    message: string,
  ): OrderPersistenceError {
    throw new Error('TODO(reto): asPersistenceError');
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!isRecord(error)) {
    return false;
  }

  return (
    error.name === 'ConditionalCheckFailedException' ||
    error.code === 'ConditionalCheckFailedException' ||
    error.__type === 'ConditionalCheckFailedException' ||
    error.__type ===
      'com.amazonaws.dynamodb.v20120810#ConditionalCheckFailedException'
  );
}

function isSender(value: unknown): value is DynamoCommandSender {
  return (
    isRecord(value) &&
    typeof (value as { send?: unknown }).send === 'function'
  );
}

function looksLikeClient(value: unknown): boolean {
  if (!isRecord(value)) {
    return false;
  }

  if (isSender(value)) {
    return true;
  }

  if (
    CLIENT_CONTAINER_KEYS.some((key) => key in value) ||
    CLIENT_ACCESSORS.some(
      (key) => typeof value[key] === 'function',
    )
  ) {
    return true;
  }

  return (
    typeof value.put === 'function' ||
    typeof value.get === 'function' ||
    typeof value.putItem === 'function' ||
    typeof value.getItem === 'function'
  );
}

function resolveSender(client: object): DynamoCommandSender {
  const directSender = extractSender(client);

  if (directSender) {
    return directSender;
  }

  const highLevelClient = extractHighLevelClient(client);

  if (highLevelClient) {
    return {
      send: async (command: unknown): Promise<unknown> => {
        if (command instanceof PutCommand) {
          const put = highLevelClient.put ?? highLevelClient.putItem;
          if (!put) {
            throw new OrderPersistenceError(
              'The DynamoDB client does not support put operations.',
            );
          }
          return put.call(highLevelClient, command.input);
        }

        if (command instanceof GetCommand) {
          const get = highLevelClient.get ?? highLevelClient.getItem;
          if (!get) {
            throw new OrderPersistenceError(
              'The DynamoDB client does not support get operations.',
            );
          }
          return get.call(highLevelClient, command.input);
        }

        if (command instanceof DeleteCommand) {
          const deleteOperation =
            highLevelClient.delete ?? highLevelClient.deleteItem;
          if (!deleteOperation) {
            throw new OrderPersistenceError(
              'The DynamoDB client does not support delete operations.',
            );
          }
          return deleteOperation.call(highLevelClient, command.input);
        }

        throw new OrderPersistenceError(
          'The DynamoDB client cannot execute the requested command.',
        );
      },
    };
  }

  throw new OrderPersistenceError(
    'The configured DynamoDB client does not expose a supported send operation.',
  );
}

function extractSender(client: object): DynamoCommandSender | null {
  if (isSender(client)) {
    return client;
  }

  const record = client as Record<string, unknown>;

  for (const key of CLIENT_CONTAINER_KEYS) {
    const candidate = record[key];

    if (isSender(candidate)) {
      return candidate;
    }
  }

  for (const accessor of CLIENT_ACCESSORS) {
    const method = record[accessor];

    if (typeof method === 'function') {
      const candidate = method.call(client);

      if (isSender(candidate)) {
        return candidate;
      }
    }
  }

  return null;
}

function extractHighLevelClient(client: object): HighLevelDynamoClient | null {
  if (!isRecord(client)) {
    return null;
  }

  const candidate = client as HighLevelDynamoClient;

  if (
    typeof candidate.put === 'function' ||
    typeof candidate.putItem === 'function' ||
    typeof candidate.get === 'function' ||
    typeof candidate.getItem === 'function'
  ) {
    return candidate;
  }

  return null;
}

function extractStoredItem(
  result: unknown,
): Record<string, unknown> | null {
  if (!isRecord(result)) {
    return null;
  }

  if (isRecord(result.Item)) {
    return result.Item;
  }

  if ('Item' in result) {
    return null;
  }

  if (typeof result.id === 'string') {
    return result;
  }

  return null;
}

function resolveTableName(configuration: unknown): string {
  if (typeof configuration === 'string' && configuration.trim().length > 0) {
    return configuration.trim();
  }

  if (isRecord(configuration)) {
    const keys = [
      'ordersTableName',
      'orderTableName',
      'ordersTable',
      'dynamoDbOrdersTable',
      'dynamoDbTableName',
      'dynamodbTableName',
      'dynamoTableName',
      'tableName',
      'ORDERS_TABLE',
      'DYNAMODB_TABLE',
      'TABLE_NAME',
    ];

    for (const key of keys) {
      const value = configuration[key];

      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
  }

  return (
    process.env.ORDERS_TABLE ??
    process.env.DYNAMODB_TABLE ??
    process.env.TABLE_NAME ??
    'orders'
  );
}