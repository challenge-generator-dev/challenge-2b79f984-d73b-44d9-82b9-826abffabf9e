export interface ErrorResponseBody {
  code: string;
  message: string;
}

export interface HttpErrorResult {
  statusCode: number;
  status: number;
  code: string;
  message: string;
  body: ErrorResponseBody;
}

export class ApplicationError extends Error {
  public readonly statusCode: number;
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(
    statusCode: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.status = statusCode;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  public toResponseBody(): ErrorResponseBody {
    return {
      code: this.code,
      message: this.message,
    };
  }
}

export class BadRequestError extends ApplicationError {
  constructor(message = 'The request is invalid.') {
    super(400, 'BAD_REQUEST', message);
  }
}

export class ValidationError extends ApplicationError {
  constructor(message = 'The request contains invalid fields.', details?: unknown) {
    super(400, 'VALIDATION_ERROR', message, details);
  }
}

export class NotFoundError extends ApplicationError {
  constructor(message = 'The requested resource was not found.') {
    super(404, 'NOT_FOUND', message);
  }
}

export class OrderNotFoundError extends ApplicationError {
  constructor(orderId?: string) {
    super(
      404,
      'ORDER_NOT_FOUND',
      orderId ? `Order ${orderId} was not found.` : 'Order was not found.',
    );
  }
}

export class ConflictError extends ApplicationError {
  constructor(message = 'The request conflicts with the current state.', code = 'CONFLICT') {
    super(409, code, message);
  }
}

export class OrderConflictError extends ConflictError {
  constructor(message = 'The order was modified by another request.', code = 'ORDER_CONFLICT') {
    super(message, code);
  }
}

export class VersionConflictError extends OrderConflictError {
  constructor(expectedVersion?: number) {
    super(
      expectedVersion === undefined
        ? 'The order version does not match the expected version.'
        : `The order version does not match expected version ${expectedVersion}.`,
      'VERSION_CONFLICT',
    );
  }
}

export class InvalidOrderStateTransitionError extends ConflictError {
  constructor(currentStatus?: string, nextStatus?: string) {
    const transition =
      currentStatus && nextStatus ? ` from ${currentStatus} to ${nextStatus}` : '';

    super(`The order status transition${transition} is not allowed.`, 'INVALID_STATUS_TRANSITION');
  }
}

export class OrderDeletionNotAllowedError extends ConflictError {
  constructor(orderId?: string, status?: string) {
    const subject = orderId ? `Order ${orderId}` : 'The order';
    const statusDescription = status ? ` while it is ${status}` : '';

    super(
      `${subject} cannot be deleted${statusDescription}.`,
      'ORDER_DELETION_NOT_ALLOWED',
    );
  }
}

export class InternalServerError extends ApplicationError {
  constructor(message = 'An unexpected internal error occurred.') {
    super(500, 'INTERNAL_ERROR', message);
  }
}

export function isApplicationError(error: unknown): error is ApplicationError {
  return error instanceof ApplicationError;
}

function hasErrorName(error: unknown): error is { name: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    typeof (error as { name?: unknown }).name === 'string'
  );
}

export function toApplicationError(error: unknown): ApplicationError {
  if (isApplicationError(error)) {
    return error;
  }

  if (hasErrorName(error) && error.name === 'ConditionalCheckFailedException') {
    return new OrderConflictError();
  }

  return new InternalServerError();
}

export function toHttpErrorResponse(error: unknown): HttpErrorResult {
  const applicationError = toApplicationError(error);
  const body = applicationError.toResponseBody();

  return {
    statusCode: applicationError.statusCode,
    status: applicationError.statusCode,
    code: body.code,
    message: body.message,
    body,
  };
}

export function toErrorBody(error: unknown): ErrorResponseBody {
  return toApplicationError(error).toResponseBody();
}

export const toErrorResponse = toHttpErrorResponse;
export const mapErrorToHttpResponse = toHttpErrorResponse;
export const buildHttpErrorResponse = toHttpErrorResponse;

export {
  ApplicationError as AppError,
  InvalidOrderStateTransitionError as InvalidStatusTransitionError,
  OrderDeletionNotAllowedError as OrderNotDeletableError,
};