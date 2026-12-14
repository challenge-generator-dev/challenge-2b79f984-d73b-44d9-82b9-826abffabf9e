# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `app/src/application/services/create-order-service.ts` — La pieza p1 (Validación de reglas de negocio y orquestación de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p2 (Persistencia en DynamoDB, condiciones de escritura y mapeo de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/http/controllers/create-order-controller.ts` — La pieza p3 (Adaptación HTTP, validación de entrada y códigos de estado, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/services/get-order-service.ts` — La pieza p4 (Consulta por identidad y distinción de recursos inexistentes, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/services/update-order-service.ts` — La pieza p5 (Actualización parcial, transiciones de estado y concurrencia optimista, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/http/controllers/order-detail-controller.ts` — La pieza p6 (Exposición REST de consultas y actualizaciones con manejo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/services/delete-order-service.ts` — absorbida: fuga de la pieza p1
- `app/src/infrastructure/http/controllers/delete-order-controller.ts` — absorbida: fuga de la pieza p3

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | `app/` | practice, chapter | server | Node | Express, DynamoDB |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate` — componente `infra` (support).
3. `cd app && npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `GET /health`
  - `POST /orders`
  - `GET /orders/:id`
  - `PATCH /orders/:id`
  - `PUT /orders/:id`
  - `DELETE /orders/:id`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `app/src/infrastructure/http/controllers/delete-order-controller.ts` — `Response.end`: Se invoca `end` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/infrastructure/http/controllers/delete-order-controller.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/infrastructure/http/middleware/error-handler.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/app.ts` — `Response.setHeader`: Se invoca `setHeader` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/app.ts` — `Response.status`: Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB expuesto por una API REST (corrida e2e c1-1)

### Misión / candidato
Persistir y consultar ordenes

### Reto
- Tema: CRUD de ordenes sobre DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de órdenes en DynamoDB
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de órdenes — objetivo: Configurar el entorno y permitir la creación de nuevas órdenes. — entregable (NO resolver): Entorno de desarrollo configurado y endpoint REST para crear órdenes.
- Fase 2: Lectura y actualización de órdenes — objetivo: Implementar la funcionalidad para leer y actualizar órdenes existentes. — entregable (NO resolver): Endpoints REST para leer y actualizar órdenes, con manejo de errores.
- Fase 3: Eliminación de órdenes y manejo de casos borde — objetivo: Implementar la funcionalidad para eliminar órdenes y manejar casos borde. — entregable (NO resolver): Endpoint REST para eliminar órdenes, con manejo de casos borde.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: app/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  },
  "terraform": {
    "resource": "aws_dynamodb_table",
    "hash_key": "orderId"
  }
}

// === ARCHIVO: app/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: app/src/domain/models/order.ts ===
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const ORDER_STATUSES: readonly OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
];

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  expectedVersion: number;
  status?: OrderStatus;
  items?: OrderItem[];
}

export type CreateOrderData = CreateOrderInput;
export type UpdateOrderData = UpdateOrderInput;
export type OrderEntity = Order;

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function copyOrderItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  }));
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulator, item) => accumulator + item.quantity * item.unitPrice,
    0,
  );

  return Math.round((total + Number.EPSILON) * 100) / 100;
}

export function createOrderEntity(
  id: string,
  input: CreateOrderInput,
  timestamp: string,
): Order {
  const items = copyOrderItems(input.items);

  return {
    id,
    customerId: input.customerId,
    status: OrderStatus.PENDING,
    items,
    total: calculateOrderTotal(items),
    createdAt: timestamp,
    updatedAt: timestamp,
    version: 1,
  };
}

export function canTransitionOrderStatus(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
): boolean {
  if (currentStatus === nextStatus) {
    return true;
  }

  const allowedTransitions: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
    [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
    [OrderStatus.CONFIRMED]: [OrderStatus.SHIPPED],
    [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED],
    [OrderStatus.DELIVERED]: [],
    [OrderStatus.CANCELLED]: [],
  };

  return allowedTransitions[currentStatus].includes(nextStatus);
}

export function canDeleteOrder(status: OrderStatus): boolean {
  return status === OrderStatus.PENDING || status === OrderStatus.CANCELLED;
}

// === ARCHIVO: app/src/domain/errors/application-errors.ts ===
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

// === ARCHIVO: app/src/domain/ports/order-repository.ts ===
import { Order } from '../models/order';

export interface OrderRepository {
  create(order: Order): Promise<Order>;

  findById(orderId: string): Promise<Order | null>;

  update(order: Order, expectedVersion?: number): Promise<Order>;

  delete(orderId: string, expectedVersion?: number): Promise<void>;
}

export type OrderRepositoryPort = OrderRepository;
export type OrderPersistencePort = OrderRepository;

// === ARCHIVO: app/src/domain/ports/order-use-cases.ts ===
import {
  CreateOrderInput,
  Order,
  UpdateOrderInput,
} from '../models/order';

export interface CreateOrderUseCase {
  execute(input: CreateOrderInput): Promise<Order>;
}

export interface GetOrderUseCase {
  execute(orderId: string): Promise<Order>;
}

export interface UpdateOrderUseCase {
  execute(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

export interface DeleteOrderUseCase {
  execute(orderId: string): Promise<void>;
}

export interface OrderUseCases {
  createOrder(input: CreateOrderInput): Promise<Order>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<void>;
}

export type CreateOrderCommand = CreateOrderInput;
export type UpdateOrderCommand = UpdateOrderInput;

export type CreateOrderInputPort = CreateOrderUseCase;
export type GetOrderInputPort = GetOrderUseCase;
export type UpdateOrderInputPort = UpdateOrderUseCase;
export type DeleteOrderInputPort = DeleteOrderUseCase;

// === ARCHIVO: app/src/application/dto/order-dto.ts ===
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

// === ARCHIVO: app/src/application/services/create-order-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import {
  ApplicationError,
  ValidationError,
} from '../../domain/errors/application-errors';
import {
  CreateOrderData,
  CreateOrderInput,
  Order,
  OrderItem,
  OrderStatus,
} from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { CreateOrderUseCase } from '../../domain/ports/order-use-cases';

export class OrderValidationError extends ValidationError {
  constructor(message: string, details?: unknown) {
    super(message, details);
    this.name = 'OrderValidationError';
  }
}

export class OrderPersistenceError extends ApplicationError {
  public readonly originalError?: unknown;

  constructor(
    message = 'The order could not be persisted.',
    originalError?: unknown,
  ) {
    super(500, 'ORDER_PERSISTENCE_ERROR', message);
    this.name = 'OrderPersistenceError';
    this.originalError = originalError;
  }
}

export class OrderAlreadyExistsError extends ApplicationError {
  constructor(orderId?: string) {
    super(
      409,
      'ORDER_ALREADY_EXISTS',
      orderId
        ? `An order with id ${orderId} already exists.`
        : 'The order already exists.',
    );
    this.name = 'OrderAlreadyExistsError';
  }
}

export class CreateOrderService implements CreateOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {
    if (
      !orderRepository ||
      typeof orderRepository.create !== 'function'
    ) {
      throw new TypeError('An OrderRepository with a create operation is required.');
    }
  }

  public async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private buildNewOrder(input: CreateOrderData): Order {
    throw new Error('TODO(reto): buildNewOrder');
  }

  private normalizeItem(candidate: unknown, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private calculateTotal(items: readonly OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}

// === ARCHIVO: app/src/infrastructure/persistence/dynamo-order-repository.ts ===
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

// === ARCHIVO: app/src/infrastructure/http/controllers/create-order-controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';

import {
  OrderAlreadyExistsError,
  OrderValidationError,
} from '../../../application/services/create-order-service';
import {
  ErrorResponse,
  parseCreateOrderRequest,
  toCreateOrderInput,
  toOrderResponse,
} from '../../../application/dto/order-dto';
import {
  ApplicationError,
  ValidationError,
} from '../../../domain/errors/application-errors';
import { CreateOrderInput } from '../../../domain/models/order';
import { CreateOrderUseCase } from '../../../domain/ports/order-use-cases';

export class CreateOrderController {
  constructor(private readonly createOrder: CreateOrderUseCase) {
    if (!createOrder || typeof createOrder.execute !== 'function') {
      throw new TypeError('A CreateOrderUseCase is required.');
    }
  }

  public async handle(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}

// === ARCHIVO: app/src/application/services/get-order-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  OrderNotFoundError,
  ValidationError,
} from '../../domain/errors/application-errors';
import { Order } from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { GetOrderUseCase } from '../../domain/ports/order-use-cases';
import { OrderValidationError } from './create-order-service';

export class GetOrderService implements GetOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(id: string): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }
}

export {
  OrderNotFoundError,
  OrderValidationError,
  ValidationError,
};

export default GetOrderService;

// === ARCHIVO: app/src/application/services/update-order-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  InvalidOrderStateTransitionError,
  OrderNotFoundError,
  ValidationError,
  VersionConflictError,
} from '../../domain/errors/application-errors';
import {
  isOrderStatus,
  Order,
  OrderItem,
  OrderStatus,
  UpdateOrderData,
  UpdateOrderInput,
} from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { UpdateOrderUseCase } from '../../domain/ports/order-use-cases';
import { OrderValidationError } from './create-order-service';

export class UpdateOrderService implements UpdateOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(
    id: string,
    changes: UpdateOrderInput,
    expectedVersion?: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private resolveExpectedVersion(
    changes: UpdateOrderData,
    expectedVersion?: number,
  ): number {
    throw new Error('TODO(reto): resolveExpectedVersion');
  }

  private assertTransition(
    currentStatus: OrderStatus,
    nextStatus: OrderStatus,
  ): void {
    throw new Error('TODO(reto): assertTransition');
  }

  private normalizeItems(value: unknown): OrderItem[] {
    throw new Error('TODO(reto): normalizeItems');
  }

  private normalizeItem(candidate: unknown, index: number): OrderItem {
    throw new Error('TODO(reto): normalizeItem');
  }

  private copyItem(item: OrderItem): OrderItem {
    throw new Error('TODO(reto): copyItem');
  }

  private calculateTotal(items: readonly OrderItem[]): number {
    throw new Error('TODO(reto): calculateTotal');
  }
}

export {
  InvalidOrderStateTransitionError,
  InvalidOrderStateTransitionError as InvalidOrderTransitionError,
  OrderNotFoundError,
  OrderValidationError,
  ValidationError,
  VersionConflictError,
  VersionConflictError as OrderVersionConflictError,
};

export default UpdateOrderService;

// === ARCHIVO: app/src/infrastructure/http/controllers/order-detail-controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';
import {
  ErrorResponse,
  OrderResponse,
  parseUpdateOrderRequest,
  toOrderResponse,
  toUpdateOrderInput,
} from '../../../application/dto/order-dto';
import {
  ApplicationError,
  InternalServerError,
} from '../../../domain/errors/application-errors';
import { Order, UpdateOrderInput } from '../../../domain/models/order';
import {
  GetOrderUseCase,
  UpdateOrderUseCase,
} from '../../../domain/ports/order-use-cases';

export interface UpdateOrderDetailPort {
  execute(
    orderId: string,
    input: UpdateOrderInput,
    expectedVersion?: number,
  ): Promise<Order>;
}

export type GetOrderPort = GetOrderUseCase;
export type UpdateOrderPort = UpdateOrderDetailPort;
export type GetOrder = GetOrderPort;
export type UpdateOrder = UpdateOrderPort;
export type DeclaredUpdateOrderUseCase = UpdateOrderUseCase;

export class OrderDetailController {
  constructor(
    private readonly getOrderUseCase: GetOrderPort,
    private readonly updateOrderUseCase: UpdateOrderPort,
  ) {}

  public async get(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): get');
  }

  public async patch(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): patch');
  }

  public async put(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): put');
  }

  public async handleGet(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handleGet');
  }

  public async handlePatch(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handlePatch');
  }

  public async handleUpdate(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): handleUpdate');
  }

  public async getOrder(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): getOrder');
  }

  public async updateOrder(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): updateOrder');
  }

  public async replaceOrderCompatibility(
    req: Request,
    res: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): replaceOrderCompatibility');
  }

  private extractOrderId(req: Request): string {
    throw new Error('TODO(reto): extractOrderId');
  }

  private sendOrder(
    res: Response,
    statusCode: number,
    order: Order,
  ): void {
    throw new Error('TODO(reto): sendOrder');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}

export default OrderDetailController;

// === ARCHIVO: app/src/acceptance/f1.test.ts ===
import { Request, Response } from 'express';

import {
  CreateOrderService,
  OrderAlreadyExistsError,
  OrderPersistenceError,
  OrderValidationError,
} from '../application/services/create-order-service';
import { ValidationError } from '../domain/errors/application-errors';
import {
  CreateOrderInput,
  Order,
} from '../domain/models/order';
import { OrderRepository } from '../domain/ports/order-repository';
import { CreateOrderUseCase } from '../domain/ports/order-use-cases';
import { CreateOrderController } from '../infrastructure/http/controllers/create-order-controller';
import {
  DynamoOrderRepository,
} from '../infrastructure/persistence/dynamo-order-repository';
import { DynamoDbClient } from '../infrastructure/persistence/dynamodb-client';

function validInput(): CreateOrderInput {
  return {
    customerId: 'customer-1',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 3, unitPrice: 5 },
    ],
  };
}

function storedOrder(): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    status: 'PENDING',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 3, unitPrice: 5 },
    ],
    total: 36,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
    version: 1,
  };
}

function repositoryDouble(
  overrides: Partial<OrderRepository> = {},
): OrderRepository {
  return {
    create: jest.fn(async (order: Order) => order),
    findById: jest.fn(async () => null),
    update: jest.fn(async (order: Order) => order),
    delete: jest.fn(async () => undefined),
    ...overrides,
  };
}

interface ResponseDouble extends Response {
  status: jest.Mock;
  location: jest.Mock;
  json: jest.Mock;
}

function responseDouble(): ResponseDouble {
  const response = {} as ResponseDouble;
  response.status = jest.fn().mockReturnValue(response);
  response.location = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

function requestWithBody(body: unknown): Request {
  return { body } as Request;
}

describe('CreateOrderService', () => {
  it('crea una orden valida', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);

    const order = await service.execute(validInput());

    expect(order.id).toEqual(expect.any(String));
    expect(order.id.length).toBeGreaterThan(0);
    expect(order.customerId).toBe('customer-1');
    expect(order.status).toBe('PENDING');
    expect(order.total).toBe(36);
    expect(order.version).toBe(1);
    expect(order.createdAt).toBe(order.updatedAt);
    expect(Number.isNaN(Date.parse(order.createdAt))).toBe(false);
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledWith(order);
  });

  it('rechaza una orden sin items', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);

    await expect(
      service.execute({ customerId: 'customer-1', items: [] }),
    ).rejects.toBeInstanceOf(OrderValidationError);

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('rechaza cantidades no positivas', async () => {
    const repository = repositoryDouble();
    const service = new CreateOrderService(repository);
    const input = validInput();
    input.items[0].quantity = 0;

    await expect(service.execute(input)).rejects.toBeInstanceOf(
      ValidationError,
    );

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('no confirma la creacion si falla la persistencia', async () => {
    const cause = new Error('connection refused');
    const repository = repositoryDouble({
      create: jest.fn(async () => {
        throw cause;
      }),
    });
    const service = new CreateOrderService(repository);

    await expect(service.execute(validInput())).rejects.toMatchObject({
      name: 'OrderPersistenceError',
      originalError: cause,
    });
  });
});

describe('DynamoOrderRepository', () => {
  it('persiste una orden nueva con condicion de no existencia', async () => {
    const send = jest.fn(async () => ({}));
    const client = { send } as unknown as DynamoDbClient;
    const repository = new DynamoOrderRepository(client, 'orders-test');
    const order = storedOrder();

    await expect(repository.create(order)).resolves.toEqual(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as {
      input: Record<string, unknown>;
    };

    expect(command.input.TableName).toBe('orders-test');
    expect(command.input.ConditionExpression).toBe(
      'attribute_not_exists(id)',
    );
    expect(command.input.Item).toMatchObject({
      id: order.id,
      customerId: order.customerId,
      status: 'PENDING',
      total: 36,
      version: 1,
    });
  });

  it('traduce una colision de identificador', async () => {
    const conditionalError = new Error('conditional write rejected');
    conditionalError.name = 'ConditionalCheckFailedException';
    const send = jest.fn(async () => {
      throw conditionalError;
    });
    const repository = new DynamoOrderRepository(
      { send } as unknown as DynamoDbClient,
      'orders-test',
    );

    await expect(repository.create(storedOrder())).rejects.toBeInstanceOf(
      OrderAlreadyExistsError,
    );
  });

  it('traduce una indisponibilidad de DynamoDB', async () => {
    const cause = new Error('socket timeout');
    const send = jest.fn(async () => {
      throw cause;
    });
    const repository = new DynamoOrderRepository(
      { send } as unknown as DynamoDbClient,
      'orders-test',
    );

    await expect(repository.get('order-1')).rejects.toBeInstanceOf(
      OrderPersistenceError,
    );

    await expect(repository.get('order-1')).rejects.toMatchObject({
      originalError: cause,
    });
  });
});

describe('CreateOrderController', () => {
  it('responde 201 al crear una orden', async () => {
    const order = storedOrder();
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => order),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(requestWithBody(validInput()), response);

    expect(useCase.execute).toHaveBeenCalledTimes(1);
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.location).toHaveBeenCalledWith('/orders/order-1');
    expect(response.json).toHaveBeenCalledWith({
      id: 'order-1',
      customerId: 'customer-1',
      status: 'PENDING',
      items: order.items,
      total: 36,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      version: 1,
    });
  });

  it('responde 400 ante una peticion malformada', async () => {
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => storedOrder()),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(
      requestWithBody({ customerId: 'customer-1', items: [] }),
      response,
    );

    expect(useCase.execute).not.toHaveBeenCalled();
    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({
      code: expect.any(String),
      message: expect.any(String),
    });
  });

  it('responde 409 ante un identificador duplicado', async () => {
    const useCase: CreateOrderUseCase = {
      execute: jest.fn(async () => {
        throw new OrderAlreadyExistsError('order-1');
      }),
    };
    const controller = new CreateOrderController(useCase);
    const response = responseDouble();

    await controller.handle(requestWithBody(validInput()), response);

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({
      code: 'ORDER_ALREADY_EXISTS',
      message: expect.any(String),
    });

    const body = response.json.mock.calls[0][0] as Record<string, unknown>;
    expect(body).not.toHaveProperty('stack');
    expect(body).not.toHaveProperty('originalError');
  });
});

// === ARCHIVO: app/src/acceptance/f2.test.ts ===
import { Request, Response } from 'express';
import {
  ErrorResponse,
} from '../application/dto/order-dto';
import { OrderValidationError } from '../application/services/create-order-service';
import { GetOrderService } from '../application/services/get-order-service';
import {
  InvalidOrderTransitionError,
  OrderVersionConflictError,
  UpdateOrderService,
} from '../application/services/update-order-service';
import {
  OrderNotFoundError,
} from '../domain/errors/application-errors';
import {
  Order,
  UpdateOrderInput,
} from '../domain/models/order';
import { OrderRepository } from '../domain/ports/order-repository';
import { GetOrderUseCase } from '../domain/ports/order-use-cases';
import {
  OrderDetailController,
  UpdateOrderDetailPort,
} from '../infrastructure/http/controllers/order-detail-controller';

function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    status: 'PENDING',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPrice: 10,
      },
    ],
    total: 20,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    version: 1,
    ...overrides,
  };
}

function createOrderRepositoryDouble(): jest.Mocked<OrderRepository> {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

interface ResponseDouble {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(): ResponseDouble {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });
  const response = { status } as unknown as Response;

  return { response, status, json };
}

function createRequest(id: string, body?: unknown): Request {
  return {
    params: { id },
    body,
  } as unknown as Request;
}

describe('GetOrderService', () => {
  it('devuelve una orden existente', async () => {
    const repository = createOrderRepositoryDouble();
    const existingOrder = makeOrder();
    repository.findById.mockResolvedValue(existingOrder);
    const service = new GetOrderService(repository);

    const result = await service.execute('order-1');

    expect(result).toBe(existingOrder);
    expect(repository.findById).toHaveBeenCalledWith('order-1');
  });

  it('rechaza un identificador vacio', async () => {
    const repository = createOrderRepositoryDouble();
    const service = new GetOrderService(repository);

    await expect(service.execute('   ')).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(repository.findById).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new GetOrderService(repository);

    await expect(service.execute('missing-order')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
  });
});

describe('UpdateOrderService', () => {
  it('actualiza una orden y conserva su identidad', async () => {
    const repository = createOrderRepositoryDouble();
    const existingOrder = makeOrder();
    repository.findById.mockResolvedValue(existingOrder);
    repository.update.mockImplementation(async (order: Order) => order);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      items: [
        {
          productId: 'product-2',
          quantity: 2,
          unitPrice: 10,
        },
        {
          productId: 'product-3',
          quantity: 1,
          unitPrice: 5,
        },
      ],
    };

    const result = await service.execute('order-1', changes, 1);

    expect(result.id).toBe(existingOrder.id);
    expect(result.createdAt).toBe(existingOrder.createdAt);
    expect(result.total).toBe(25);
    expect(result.version).toBe(2);
    expect(repository.update).toHaveBeenCalledTimes(1);

    const [persistedOrder, expectedVersion] =
      repository.update.mock.calls[0];

    expect(persistedOrder).toEqual(
      expect.objectContaining({
        id: existingOrder.id,
        createdAt: existingOrder.createdAt,
        total: 25,
        version: 2,
      }),
    );
    expect(expectedVersion).toBe(1);
  });

  it('rechaza una transicion de estado no permitida', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(
      makeOrder({ status: 'DELIVERED', version: 3 }),
    );
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 3,
      status: 'PENDING',
    };

    await expect(
      service.execute('order-1', changes, 3),
    ).rejects.toBeInstanceOf(InvalidOrderTransitionError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente al actualizar', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      status: 'CONFIRMED',
    };

    await expect(
      service.execute('missing-order', changes, 1),
    ).rejects.toBeInstanceOf(OrderNotFoundError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('propaga un conflicto de version', async () => {
    const repository = createOrderRepositoryDouble();
    repository.findById.mockResolvedValue(makeOrder());
    const conflict = new OrderVersionConflictError(1);
    repository.update.mockRejectedValue(conflict);
    const service = new UpdateOrderService(repository);
    const changes: UpdateOrderInput = {
      expectedVersion: 1,
      status: 'CONFIRMED',
    };

    await expect(
      service.execute('order-1', changes, 1),
    ).rejects.toBe(conflict);
  });
});

describe('OrderDetailController', () => {
  it('responde 200 al consultar una orden existente', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    const order = makeOrder();
    getOrder.execute.mockResolvedValue(order);
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.get(createRequest('order-1'), response);

    expect(getOrder.execute).toHaveBeenCalledWith('order-1');
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: order.id,
        customerId: order.customerId,
        version: order.version,
      }),
    );
  });

  it('responde 404 al consultar una orden inexistente', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    getOrder.execute.mockRejectedValue(
      new OrderNotFoundError('missing-order'),
    );
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.get(createRequest('missing-order'), response);

    expect(status).toHaveBeenCalledWith(404);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(body).not.toHaveProperty('stack');
  });

  it('responde 200 al actualizar una orden', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    const updatedOrder = makeOrder({
      status: 'CONFIRMED',
      version: 2,
      updatedAt: '2026-01-02T00:00:00.000Z',
    });
    updateOrder.execute.mockResolvedValue(updatedOrder);
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.patch(
      createRequest('order-1', {
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      response,
    );

    expect(updateOrder.execute).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      1,
    );
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: updatedOrder.id,
        status: 'CONFIRMED',
        version: 2,
      }),
    );
  });

  it('responde 409 ante un conflicto de actualizacion', async () => {
    const getOrder: jest.Mocked<GetOrderUseCase> = {
      execute: jest.fn(),
    };
    const updateOrder: jest.Mocked<UpdateOrderDetailPort> = {
      execute: jest.fn(),
    };
    updateOrder.execute.mockRejectedValue(
      new OrderVersionConflictError(1),
    );
    const controller = new OrderDetailController(getOrder, updateOrder);
    const { response, status, json } = createResponseDouble();

    await controller.patch(
      createRequest('order-1', {
        expectedVersion: 1,
        status: 'CONFIRMED',
      }),
      response,
    );

    expect(status).toHaveBeenCalledWith(409);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(body).not.toHaveProperty('stack');
    expect(body).not.toHaveProperty('details');
  });
});

// === ARCHIVO: app/src/application/services/delete-order-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  NotFoundError,
  OrderDeletionNotAllowedError,
} from '../../domain/errors/application-errors';
import { OrderStatus } from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order-repository';
import { DeleteOrderUseCase } from '../../domain/ports/order-use-cases';

// Estados desde los que la política del dominio permite eliminar una orden.
const DELETABLE_STATUSES: readonly OrderStatus[] = ['PENDING', 'CANCELLED'];

// Caso de uso de eliminación. El método execute cumple el contrato del puerto
// DeleteOrderUseCase y es el único punto donde vive la lógica de borrado.
export class DeleteOrderService implements DeleteOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  public async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeOrderId(orderId: string): string {
    if (typeof orderId !== 'string' || orderId.trim().length === 0) {
      throw new NotFoundError('The order identifier is required.');
    }

    return orderId.trim();
  }
}

// === ARCHIVO: app/src/infrastructure/config/env.ts ===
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

// === ARCHIVO: app/src/infrastructure/persistence/dynamodb-client.ts ===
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

// === ARCHIVO: app/src/infrastructure/http/controllers/delete-order-controller.ts ===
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

// === ARCHIVO: app/src/infrastructure/http/middleware/error-handler.ts ===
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

// === ARCHIVO: app/src/infrastructure/http/routes/order-routes.ts ===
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

// === ARCHIVO: app/src/infrastructure/config/container.ts ===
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

// === ARCHIVO: app/src/app.ts ===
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

// === ARCHIVO: app/src/server.ts ===
import { createServer, type Server } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';
import {
  AppContainer,
  createContainer,
} from './infrastructure/config/container';
import {
  Env,
  loadEnv,
} from './infrastructure/config/env';

export interface RunningServer {
  readonly env: Env;
  readonly container: AppContainer;
  readonly app: Express;
  readonly server: Server;
}

export async function startServer(): Promise<RunningServer> {
  const env = loadEnv();
  const container = createContainer(env);
  const app = createApp(container);
  const server = createServer(app);

  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;

  await listen(server, env.port);

  console.log(
    `[orders-api] listening on http://0.0.0.0:${env.port} (${env.nodeEnv})`,
  );

  return { env, container, app, server };
}

export async function stopServer(running: RunningServer): Promise<void> {
  const { server } = running;

  if (!server.listening) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });

    server.closeIdleConnections();
  });
}

function listen(server: Server, port: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.off('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.off('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(port, '0.0.0.0');
  });
}

// === ARCHIVO: app/src/main.ts ===
import {
  RunningServer,
  startServer,
  stopServer,
} from './server';

let activeServer: RunningServer | undefined;
let shutdownStarted = false;

export async function bootstrap(): Promise<void> {
  try {
    activeServer = await startServer();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[orders-api] startup failed: ${message}`);
    process.exitCode = 1;
    return;
  }

  process.once('SIGINT', () => {
    void shutdown('SIGINT');
  });
  process.once('SIGTERM', () => {
    void shutdown('SIGTERM');
  });
}

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (shutdownStarted) {
    return;
  }

  shutdownStarted = true;
  const running = activeServer;

  if (!running) {
    return;
  }

  console.log(`[orders-api] received ${signal}; closing HTTP server`);

  const forceCloseTimer = setTimeout(() => {
    console.error('[orders-api] forcing remaining HTTP connections to close');
    running.server.closeAllConnections();
  }, 10_000);
  forceCloseTimer.unref();

  try {
    await stopServer(running);
    console.log('[orders-api] HTTP server stopped');
    process.exitCode = 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[orders-api] shutdown failed: ${message}`);
    process.exitCode = 1;
  } finally {
    clearTimeout(forceCloseTimer);
  }
}

if (require.main === module) {
  void bootstrap();
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/variables.tf ===
variable "aws_region" {
  description = "Región de AWS donde se despliegan los recursos de órdenes."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.aws_region))
    error_message = "aws_region debe tener un formato válido, por ejemplo us-east-1."
  }
}

variable "region" {
  description = "Región utilizada por la configuración del entorno cuando se referencia con este nombre."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.region))
    error_message = "region debe tener un formato válido, por ejemplo us-east-1."
  }
}

variable "environment" {
  description = "Entorno de despliegue. Se utiliza en nombres y etiquetas para aislar recursos."
  type        = string
  default     = "dev"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", var.environment))
    error_message = "environment debe usar minúsculas, números o guiones, con una longitud de 2 a 16 caracteres."
  }
}

variable "project_name" {
  description = "Nombre del proyecto utilizado como prefijo en los recursos de pedidos."
  type        = string
  default     = "orders-crud"

  validation {
    condition     = length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe contener al menos dos caracteres."
  }
}

variable "project" {
  description = "Identificador del proyecto para configuraciones que utilizan el nombre corto de entrada."
  type        = string
  default     = "orders-crud"

  validation {
    condition     = length(trimspace(var.project)) >= 2
    error_message = "project debe contener al menos dos caracteres."
  }
}

variable "table_name" {
  description = "Nombre de la tabla de órdenes. Puede ser un nombre completo o el sufijo usado por el módulo."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, números, punto, guion y guion bajo, con una longitud de 3 a 255 caracteres."
  }
}

variable "orders_table_name" {
  description = "Nombre explícito de la tabla de pedidos para la configuración del entorno."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name solo admite letras, números, punto, guion y guion bajo."
  }
}

// === ARCHIVO: infra/modules/orders/variables.tf ===
variable "environment" {
  description = "Entorno donde se despliega el módulo de pedidos."
  type        = string
  default     = "dev"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", var.environment))
    error_message = "environment debe usar minúsculas, números o guiones."
  }
}

variable "project_name" {
  description = "Nombre del proyecto. Se combina con el entorno para construir nombres únicos."
  type        = string
  default     = null

  validation {
    condition     = var.project_name == null ? true : length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe ser nulo o contener al menos dos caracteres."
  }
}

variable "project" {
  description = "Identificador corto del proyecto, aceptado como alternativa a project_name."
  type        = string
  default     = null

  validation {
    condition     = var.project == null ? true : length(trimspace(var.project)) >= 2
    error_message = "project debe ser nulo o contener al menos dos caracteres."
  }
}

variable "table_name" {
  description = "Nombre exacto de la tabla DynamoDB. Si se omite, se genera con proyecto, entorno y orders."
  type        = string
  default     = null

  validation {
    condition     = var.table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "orders_table_name" {
  description = "Nombre explícito alternativo para la tabla de pedidos."
  type        = string
  default     = null

  validation {
    condition     = var.orders_table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo utilizado por configuraciones que identifican la tabla por su tecnología."
  type        = string
  default     = null

  validation {
    condition     = var.dynamodb_table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.dynamodb_table_name))
    error_message = "dynamodb_table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "aws_region" {
  description = "Región informativa utilizada en las etiquetas de los recursos."
  type        = string
  default     = null
}

variable "region" {
  description = "Región alternativa utilizada en las etiquetas cuando no se proporciona aws_region."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias del módulo."
  type        = map(string)
  default     = {}
}

locals {
  project_identifier = coalesce(var.project_name, var.project, "orders-crud")
  region_identifier  = coalesce(var.aws_region, var.region, "us-east-1")
  name_prefix        = "${local.project_identifier}-${var.environment}"
  table_identifier = coalesce(
    var.table_name,
    var.orders_table_name,
    var.dynamodb_table_name,
    "${local.name_prefix}-orders"
  )
  common_tags = merge(
    {
      Project     = local.project_identifier
      Environment = var.environment
      Component   = "orders"
      ManagedBy   = "Terraform"
      Region      = local.region_identifier
    },
    var.tags
  )
}

// === ARCHIVO: infra/modules/orders/dynamodb.tf ===
# La clave de partición id y el modo bajo demanda soportan el CRUD sin capacidad provisionada.
resource "aws_dynamodb_table" "orders" {
  name         = local.table_identifier
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"
  table_class  = "STANDARD"

  deletion_protection_enabled = contains(["prod", "production"], var.environment)

  attribute {
    name = "id"
    type = "S"
  }

  point_in_time_recovery {
    enabled = true
  }

  server_side_encryption {
    enabled = true
  }

  timeouts {
    create = "10m"
    update = "10m"
    delete = "10m"
  }

  tags = merge(
    local.common_tags,
    {
      Name = local.table_identifier
    }
  )
}

// === ARCHIVO: infra/modules/orders/iam.tf ===
# Documento de mínimo privilegio: únicamente las cuatro operaciones usadas por el repositorio.
data "aws_iam_policy_document" "orders_dynamodb" {
  statement {
    sid    = "OrdersTableItemCrud"
    effect = "Allow"

    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem"
    ]

    resources = [
      aws_dynamodb_table.orders.arn
    ]
  }
}

resource "aws_iam_policy" "orders_dynamodb" {
  name        = "${local.name_prefix}-orders-dynamodb"
  path        = "/service/"
  description = "Permite al servicio de órdenes ejecutar operaciones CRUD sobre los ítems de su tabla DynamoDB."
  policy      = data.aws_iam_policy_document.orders_dynamodb.json

  tags = merge(
    local.common_tags,
    {
      Name = "${local.name_prefix}-orders-dynamodb"
    }
  )
}

// === ARCHIVO: infra/modules/orders/outputs.tf ===
output "table_name" {
  description = "Nombre de la tabla DynamoDB que almacena las órdenes."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla DynamoDB de órdenes."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador asignado por AWS a la tabla de órdenes."
  value       = aws_dynamodb_table.orders.id
}

output "orders_table_name" {
  description = "Nombre de la tabla de pedidos para consumo desde el módulo raíz."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_arn" {
  description = "ARN de la tabla de pedidos para consumo desde el módulo raíz."
  value       = aws_dynamodb_table.orders.arn
}

output "dynamodb_table_name" {
  description = "Nombre de la tabla DynamoDB expuesto con una denominación explícita."
  value       = aws_dynamodb_table.orders.name
}

output "dynamodb_table_arn" {
  description = "ARN de la tabla DynamoDB expuesto con una denominación explícita."
  value       = aws_dynamodb_table.orders.arn
}

output "policy_arn" {
  description = "ARN de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "policy_name" {
  description = "Nombre de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "policy_id" {
  description = "Identificador de la política IAM de acceso a la tabla."
  value       = aws_iam_policy.orders_dynamodb.id
}

output "iam_policy_arn" {
  description = "ARN de la política IAM que debe asociarse al rol de ejecución del servicio."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "iam_policy_name" {
  description = "Nombre de la política IAM que debe asociarse al rol de ejecución."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "dynamodb_policy_arn" {
  description = "ARN de la política de mínimo privilegio para DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "dynamodb_policy_document" {
  description = "Documento JSON de la política para revisión o integración con otros módulos."
  value       = data.aws_iam_policy_document.orders_dynamodb.json
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del entorno de desarrollo para el modulo raiz de infraestructura de ordenes.
# Este archivo no crea recursos: unicamente asigna las variables declaradas en variables.tf.
# Las credenciales de AWS no se definen aqui; se resuelven con la cadena del proveedor
# (perfil local, variables de entorno o rol de ejecucion) antes de ejecutar el plan.

# Region informativa usada en las etiquetas. Debe coincidir con la region configurada
# en providers.tf, que es la que realmente determina donde se crean los recursos.
aws_region = "us-east-1"
region     = "us-east-1"

# Identificadores logicos del proyecto y del ambiente. Se combinan en el modulo
# para construir prefijos y etiquetas consistentes sin repetir nombres por recurso.
environment  = "dev"
project_name = "orders-crud"
project      = "orders-crud"

# Nombre fisico de la tabla para desarrollo. Incluye proyecto y entorno para evitar
# colisiones cuando varias personas despliegan en la misma cuenta de laboratorio.
# Debe cumplir el patron de DynamoDB: letras, numeros, guion, guion bajo o punto.
table_name        = "orders-crud-dev-orders"
orders_table_name = "orders-crud-dev-orders"

# Uso esperado desde la raiz del repositorio:
# terraform plan -var-file="environments/dev/terraform.tfvars"
# terraform apply -var-file="environments/dev/terraform.tfvars"

// === ARCHIVO: infra/README.md ===
# Infraestructura de ordenes en AWS

Este directorio define la infraestructura minima del CRUD de ordenes: una tabla DynamoDB bajo demanda y una politica IAM de minimo privilegio que el servicio necesita para operar sobre ella. No contiene codigo de la API ni secretos.

## Estructura

- versions.tf fija Terraform 1.9.x y el AWS Provider 5.100.0.
- providers.tf configura el proveedor en us-east-1.
- variables.tf declara las entradas del modulo raiz.
- main.tf invoca el modulo reutilizable modules/orders.
- outputs.tf expone los valores que consumen otros componentes.
- modules/orders/dynamodb.tf define la tabla con id como clave de particion y modo PAY_PER_REQUEST.
- modules/orders/iam.tf define la politica limitada a las operaciones usadas por el repositorio.
- modules/orders/variables.tf y outputs.tf contienen el contrato del modulo.
- environments/dev/terraform.tfvars asigna los valores del ambiente de desarrollo.

## Requisitos

- Terraform 1.9 o superior dentro del rango declarado en versions.tf.
- Credenciales de AWS disponibles mediante la cadena estandar del proveedor: perfil local, variables de entorno o rol asignado. Nunca se escriben access keys, account IDs ni secretos en los archivos tfvars.
- Permisos para crear y destruir la tabla DynamoDB y la politica IAM del laboratorio.

## Configuracion

El archivo environments/dev/terraform.tfvars define region informativa, proyecto, entorno y nombre fisico de la tabla. La region efectiva de los recursos es la de providers.tf; si se cambia de region hay que actualizar ambos puntos para que las etiquetas sigan siendo coherentes. El nombre de tabla incluye proyecto y entorno para evitar colisiones en una cuenta compartida.

## Uso

Desde la raiz del repositorio:

    terraform init
    terraform fmt -check
    terraform validate
    terraform plan -var-file="environments/dev/terraform.tfvars"
    terraform apply -var-file="environments/dev/terraform.tfvars"

Para retirar los recursos del laboratorio:

    terraform destroy -var-file="environments/dev/terraform.tfvars"

Revisa siempre el plan antes de aplicar. Un cambio de nombre de tabla puede reemplazar el recurso y eliminar los datos existentes en el ambiente.

## Salidas e integracion

Los outputs principales son el nombre y ARN de la tabla, y el ARN o nombre de la politica IAM. El servicio de ordenes recibe el nombre de la tabla por configuracion de entorno, y su rol de ejecucion debe tener asociada la politica generada. No se entregan credenciales estaticas a la aplicacion.

## Estado y operacion

El estado local es aceptable solo para el laboratorio. No versiones .terraform, terraform.tfstate ni sus copias de respaldo. Para trabajo en equipo, migra el estado a un backend remoto cifrado, con bloqueo y control de acceso; conserva el mismo modulo y cambia unicamente la configuracion de backend. Antes de promover a otro ambiente, crea su propio tfvars y revisa etiquetas, nombres y politica resultante.

// === ARCHIVO: infra/main.tf ===
# El entorno raiz solo compone el modulo reutilizable: la definicion de la
# tabla y de la politica IAM permanece encapsulada en modules/orders.
locals {
  environment_name = lower(trimspace(var.environment))

  resource_tags = {
    Project     = var.project_name
    Environment = local.environment_name
    Component   = "orders"
    ManagedBy   = "Terraform"
    Region      = var.aws_region
  }
}

module "orders" {
  source = "./modules/orders"

  aws_region   = var.aws_region
  environment  = local.environment_name
  project_name = var.project_name
  table_name   = var.table_name

  tags = local.resource_tags
}

check "orders_environment_configuration" {
  assert {
    condition     = length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe contener al menos dos caracteres para identificar los recursos."
  }

  assert {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", local.environment_name))
    error_message = "environment debe iniciar con una letra y usar solo minusculas, numeros o guiones."
  }

  assert {
    condition     = length(trimspace(var.aws_region)) > 0
    error_message = "aws_region no puede estar vacia; el proveedor y las etiquetas requieren una region."
  }
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas del entorno raiz. Los consumidores de infraestructura, como el
# pipeline de despliegue o la configuracion del servicio, deben tomar estos
# valores en lugar de reconstruir nombres o ARN por convencion.

output "orders_table_name" {
  description = "Nombre de la tabla DynamoDB creada por el modulo de pedidos para el entorno actual."
  value       = module.orders.orders_table_name
}

output "orders_table_arn" {
  description = "ARN completo de la tabla de pedidos, apto para referencias IAM y configuracion del runtime."
  value       = module.orders.orders_table_arn
}

output "orders_iam_policy_arn" {
  description = "ARN de la politica de minimo privilegio que concede al servicio las operaciones CRUD requeridas sobre la tabla."
  value       = module.orders.iam_policy_arn
}

output "orders_runtime_configuration" {
  description = "Conjunto consolidado de valores que la aplicacion necesita para localizar la tabla y recibir permisos."
  value = {
    table_name   = module.orders.orders_table_name
    table_arn    = module.orders.orders_table_arn
    iam_policy   = module.orders.iam_policy_arn
    aws_region   = var.aws_region
    environment  = local.environment_name
    project_name = var.project_name
  }
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
