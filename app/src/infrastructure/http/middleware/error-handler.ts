import type { NextFunction, Request, Response } from 'express';

import type { ErrorResponse } from '../../../application/dto/order-dto';
import { ApplicationError } from '../../../domain/errors/application-errors';

interface HttpResponseWriter {
  statusCode: number;
  readonly headersSent: boolean;
  json(body: ErrorResponse): unknown;
}

interface ErrorLike {
  readonly status?: unknown;
  readonly statusCode?: unknown;
  readonly type?: unknown;
  readonly name?: unknown;
  readonly code?: unknown;
  readonly __type?: unknown;
}

export interface NormalizedHttpError {
  statusCode: number;
  body: ErrorResponse;
}

export type AsyncRouteHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
) => Promise<unknown>;

/**
 * Adapta la respuesta de Express a la superficie mínima utilizada por el
 * middleware, evitando exponer detalles de la respuesta dentro de los helpers.
 */
function asHttpResponseWriter(response: Response): HttpResponseWriter {
  return response as unknown as HttpResponseWriter;
}

function writeError(
  response: HttpResponseWriter,
  statusCode: number,
  body: ErrorResponse,
): void {
  response.statusCode = statusCode;
  response.json(body);
}

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  const httpResponse = asHttpResponseWriter(response);

  if (httpResponse.headersSent) {
    next(error);
    return;
  }

  const normalized = normalizeError(error);

  if (normalized.statusCode >= 500) {
    console.error('[orders-api] unhandled request error', error);
  }

  writeError(httpResponse, normalized.statusCode, normalized.body);
}

export function notFoundHandler(
  _request: Request,
  response: Response,
): void {
  writeError(asHttpResponseWriter(response), 404, {
    code: 'NOT_FOUND',
    message: 'The requested route was not found.',
  });
}

export function asyncHandler(handler: AsyncRouteHandler) {
  return (
    request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    void Promise.resolve()
      .then(() => handler(request, response, next))
      .catch((error: unknown) => {
        next(error);
      });
  };
}

export function normalizeError(error: unknown): NormalizedHttpError {
  if (error instanceof ApplicationError) {
    const body = error.toResponseBody();

    return {
      statusCode: error.statusCode,
      body: {
        code: body.code,
        message: body.message,
      },
    };
  }

  if (isConditionalCheckFailed(error)) {
    return {
      statusCode: 409,
      body: {
        code: 'ORDER_CONFLICT',
        message: 'The order was modified by another request.',
      },
    };
  }

  if (isPayloadTooLargeError(error)) {
    return {
      statusCode: 413,
      body: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'The request body is too large.',
      },
    };
  }

  if (isMalformedJsonError(error)) {
    return {
      statusCode: 400,
      body: {
        code: 'INVALID_JSON',
        message: 'The request body contains malformed JSON.',
      },
    };
  }

  const statusCode = extractStatusCode(error);

  if (statusCode !== undefined && statusCode < 500) {
    return {
      statusCode,
      body: {
        code: codeForHttpStatus(statusCode),
        message: messageForHttpStatus(statusCode),
      },
    };
  }

  return {
    statusCode: 500,
    body: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected internal error occurred.',
    },
  };
}

export function toErrorResponse(error: unknown): ErrorResponse {
  return normalizeError(error).body;
}

export const toErrorResponseBody = toErrorResponse;
export const errorHandlerMiddleware = errorHandler;
export const notFoundMiddleware = notFoundHandler;
export const asyncHandlerMiddleware = asyncHandler;

function isConditionalCheckFailed(error: unknown): boolean {
  return hasErrorName(error, 'ConditionalCheckFailedException');
}

function isMalformedJsonError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as ErrorLike;

  if (candidate.type === 'entity.parse.failed') {
    return true;
  }

  if (!(error instanceof SyntaxError)) {
    return false;
  }

  return candidate.status === 400 || candidate.statusCode === 400;
}

function isPayloadTooLargeError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as ErrorLike;

  return (
    candidate.status === 413 ||
    candidate.statusCode === 413 ||
    candidate.type === 'entity.too.large'
  );
}

function hasErrorName(error: unknown, expected: string): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as ErrorLike;

  return (
    candidate.name === expected ||
    candidate.code === expected ||
    (typeof candidate.__type === 'string' &&
      candidate.__type.endsWith(`#${expected}`))
  );
}

function extractStatusCode(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const candidate = error as ErrorLike;

  return (
    toHttpStatusCode(candidate.status) ??
    toHttpStatusCode(candidate.statusCode)
  );
}

function toHttpStatusCode(value: unknown): number | undefined {
  return typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
    ? value
    : undefined;
}

function codeForHttpStatus(statusCode: number): string {
  switch (statusCode) {
    case 400:
      return 'BAD_REQUEST';
    case 401:
      return 'UNAUTHORIZED';
    case 403:
      return 'FORBIDDEN';
    case 404:
      return 'NOT_FOUND';
    case 405:
      return 'METHOD_NOT_ALLOWED';
    case 409:
      return 'CONFLICT';
    case 413:
      return 'PAYLOAD_TOO_LARGE';
    case 415:
      return 'UNSUPPORTED_MEDIA_TYPE';
    case 422:
      return 'UNPROCESSABLE_ENTITY';
    case 429:
      return 'TOO_MANY_REQUESTS';
    default:
      return 'REQUEST_ERROR';
  }
}

function messageForHttpStatus(statusCode: number): string {
  switch (statusCode) {
    case 404:
      return 'The requested resource was not found.';
    case 409:
      return 'The request conflicts with the current state.';
    case 413:
      return 'The request body is too large.';
    case 429:
      return 'Too many requests were received.';
    default:
      return 'The request could not be processed.';
  }
}

export default errorHandler;