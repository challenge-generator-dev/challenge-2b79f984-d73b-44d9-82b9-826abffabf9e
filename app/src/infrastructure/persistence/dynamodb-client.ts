import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  DEFAULT_AWS_REGION,
  DEFAULT_DYNAMODB_ENDPOINT,
  Env,
  loadEnv,
} from '../config/env';

export type DynamoDbClient = DynamoDBDocumentClient;
export type DynamoDBDocument = DynamoDBDocumentClient;

export { DynamoDBClient, DynamoDBDocumentClient };

export interface DynamoDbClientSettings {
  readonly region: string;
  readonly endpoint: string;
}

function firstNonBlank(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

export function resolveDynamoDbClientSettings(
  env: Env = loadEnv(),
): DynamoDbClientSettings {
  const region =
    firstNonBlank(env.awsRegion, env.AWS_REGION, env.region) ??
    DEFAULT_AWS_REGION;
  const configuredEndpoint =
    firstNonBlank(
      env.dynamodbEndpoint,
      env.DYNAMODB_ENDPOINT,
      env.endpoint,
    ) ?? DEFAULT_DYNAMODB_ENDPOINT;

  return {
    region,
    endpoint: configuredEndpoint.replace(/\/+$/, ''),
  };
}

export function createDynamoDbClient(env: Env = loadEnv()): DynamoDbClient {
  const settings = resolveDynamoDbClientSettings(env);
  const clientConfiguration: DynamoDBClientConfig = {
    region: settings.region,
    endpoint: settings.endpoint,
  };
  const lowLevelClient = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      convertEmptyValues: false,
      removeUndefinedValues: true,
      convertClassInstanceToMap: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const createDynamoDbDocumentClient = createDynamoDbClient;
export const createDynamoDBDocumentClient = createDynamoDbClient;
export const createDynamoDBClient = createDynamoDbClient;
export const createDocumentClient = createDynamoDbClient;

let sharedClient: DynamoDbClient | undefined;

export function getDynamoDbClient(env?: Env): DynamoDbClient {
  if (sharedClient === undefined) {
    sharedClient = createDynamoDbClient(env ?? loadEnv());
  }

  return sharedClient;
}

export function resetDynamoDbClient(): void {
  sharedClient = undefined;
}

export default createDynamoDbClient;