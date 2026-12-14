import { ValidationError } from '../../domain/errors/application-errors';
import {
  CreateOrderInput,
  isOrderStatus,
  Order,
  OrderItem as DomainOrderItem,
  OrderStatus,
  UpdateOrderInput,
} from '../../domain/models/order';

export { OrderStatus };

export interface HealthResponse {
  status: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderResponse {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface CreateOrderRequest {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderRequest {
  expectedVersion: number;
  status?: OrderStatus;
  items?: OrderItem[];
}

export interface ErrorResponse {
  code: string;
  message: string;
}

export type OrderItemDto = OrderItem;
export type OrderDto = OrderResponse;

export function toOrderResponse(order: Order): OrderResponse {
  return {
    id: order.id,
    customerId: order.customerId,
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    total: order.total,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    version: order.version,
  };
}

export function toOrderResponseList(orders: readonly Order[]): OrderResponse[] {
  return orders.map((order) => toOrderResponse(order));
}

export function toCreateOrderInput(request: CreateOrderRequest): CreateOrderInput {
  return {
    customerId: request.customerId,
    items: request.items.map(copyItem),
  };
}

export function toUpdateOrderInput(request: UpdateOrderRequest): UpdateOrderInput {
  return {
    expectedVersion: request.expectedVersion,
    status: request.status,
    items: request.items?.map(copyItem),
  };
}

function copyItem(item: DomainOrderItem): OrderItem {
  return {
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateItems(value: unknown, fieldName: string): OrderItem[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new ValidationError(`${fieldName} must contain at least one item.`);
  }

  return value.map((candidate, index) => {
    if (!isRecord(candidate)) {
      throw new ValidationError(`${fieldName}[${index}] must be an object.`);
    }

    const productId = candidate.productId;
    const quantity = candidate.quantity;
    const unitPrice = candidate.unitPrice;

    if (typeof productId !== 'string' || productId.trim().length === 0) {
      throw new ValidationError(`${fieldName}[${index}].productId is required.`);
    }

    if (
      typeof quantity !== 'number' ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      throw new ValidationError(
        `${fieldName}[${index}].quantity must be a positive integer.`,
      );
    }

    if (
      typeof unitPrice !== 'number' ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      throw new ValidationError(
        `${fieldName}[${index}].unitPrice must be a non-negative number.`,
      );
    }

    return {
      productId: productId.trim(),
      quantity,
      unitPrice,
    };
  });
}

export function parseCreateOrderRequest(payload: unknown): CreateOrderRequest {
  if (!isRecord(payload)) {
    throw new ValidationError('The request body must be a JSON object.');
  }

  if (
    typeof payload.customerId !== 'string' ||
    payload.customerId.trim().length === 0
  ) {
    throw new ValidationError('customerId is required.');
  }

  return {
    customerId: payload.customerId.trim(),
    items: validateItems(payload.items, 'items'),
  };
}

export function parseUpdateOrderRequest(payload: unknown): UpdateOrderRequest {
  if (!isRecord(payload)) {
    throw new ValidationError('The request body must be a JSON object.');
  }

  const expectedVersion = payload.expectedVersion;

  if (
    typeof expectedVersion !== 'number' ||
    !Number.isInteger(expectedVersion) ||
    expectedVersion < 1
  ) {
    throw new ValidationError('expectedVersion must be a positive integer.');
  }

  if (payload.status === undefined && payload.items === undefined) {
    throw new ValidationError('At least one of status or items must be provided.');
  }

  let status: OrderStatus | undefined;

  if (payload.status !== undefined) {
    if (!isOrderStatus(payload.status)) {
      throw new ValidationError('status is not a valid order status.');
    }

    status = payload.status;
  }

  return {
    expectedVersion,
    status,
    items:
      payload.items === undefined
        ? undefined
        : validateItems(payload.items, 'items'),
  };
}

export class OrderMapper {
  public static toResponse(order: Order): OrderResponse {
    return toOrderResponse(order);
  }

  public static toResponseList(orders: readonly Order[]): OrderResponse[] {
    return toOrderResponseList(orders);
  }
}

export const mapOrderToResponse = toOrderResponse;
export const orderToResponse = toOrderResponse;
export const validateCreateOrderRequest = parseCreateOrderRequest;
export const validateUpdateOrderRequest = parseUpdateOrderRequest;