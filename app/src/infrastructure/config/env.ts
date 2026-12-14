export const DEFAULT_HTTP_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE = 'orders';
export const DEFAULT_DYNAMODB_ENDPOINT = 'http://localhost:8000';

export interface Env {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly region: string;
  readonly tableName: string;
  readonly ordersTableName: string;
  readonly dynamodbTableName: string;
  readonly dynamoDbTableName: string;
  readonly dynamodbEndpoint: string;
  readonly endpoint: string;
  readonly NODE_ENV: string;
  readonly PORT: number;
  readonly HTTP_PORT: number;
  readonly AWS_REGION: string;
  readonly DYNAMODB_TABLE: string;
  readonly DYNAMODB_TABLE_NAME: string;
  readonly ORDERS_TABLE: string;
  readonly TABLE_NAME: string;
  readonly DYNAMODB_ENDPOINT: string;
}

export type EnvConfig = Env;
export type AppConfig = Env;
export type Environment = Env;

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function readPort(value: string | undefined): number {
  const candidate = firstNonBlank(value);

  if (candidate === undefined) {
    return DEFAULT_HTTP_PORT;
  }

  const parsed = Number(candidate);

  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    return DEFAULT_HTTP_PORT;
  }

  return parsed;
}

function readTableName(value: string | undefined): string {
  const candidate = firstNonBlank(value) ?? DEFAULT_ORDERS_TABLE;

  if (!/^[a-zA-Z0-9_.-]{3,255}$/.test(candidate)) {
    return DEFAULT_ORDERS_TABLE;
  }

  return candidate;
}

function readEndpoint(value: string | undefined): string {
  const candidate = firstNonBlank(value) ?? DEFAULT_DYNAMODB_ENDPOINT;

  try {
    const parsed = new URL(candidate);

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return DEFAULT_DYNAMODB_ENDPOINT;
    }

    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return DEFAULT_DYNAMODB_ENDPOINT;
  }
}

function readText(value: string | undefined, fallback: string): string {
  return firstNonBlank(value) ?? fallback;
}

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const nodeEnv = readText(source.NODE_ENV, 'development');
  const port = readPort(source.PORT ?? source.HTTP_PORT);
  const awsRegion = readText(
    source.AWS_REGION ?? source.AWS_DEFAULT_REGION,
    DEFAULT_AWS_REGION,
  );
  const tableName = readTableName(
    source.ORDERS_TABLE ??
      source.DYNAMODB_TABLE ??
      source.DYNAMODB_TABLE_NAME ??
      source.TABLE_NAME,
  );
  const dynamodbEndpoint = readEndpoint(
    source.DYNAMODB_ENDPOINT ??
      source.AWS_ENDPOINT_URL_DYNAMODB ??
      source.AWS_ENDPOINT_URL,
  );

  return Object.freeze({
    nodeEnv,
    port,
    awsRegion,
    region: awsRegion,
    tableName,
    ordersTableName: tableName,
    dynamodbTableName: tableName,
    dynamoDbTableName: tableName,
    dynamodbEndpoint,
    endpoint: dynamodbEndpoint,
    NODE_ENV: nodeEnv,
    PORT: port,
    HTTP_PORT: port,
    AWS_REGION: awsRegion,
    DYNAMODB_TABLE: tableName,
    DYNAMODB_TABLE_NAME: tableName,
    ORDERS_TABLE: tableName,
    TABLE_NAME: tableName,
    DYNAMODB_ENDPOINT: dynamodbEndpoint,
  });
}

export const getEnv = loadEnv;
export const loadEnvironment = loadEnv;
export const readEnv = loadEnv;

export const environment: Env = loadEnv();
export const env: Env = environment;
export const config: Env = environment;
export const ENV: Env = environment;

export default environment;