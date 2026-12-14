# Implementación de CRUD de órdenes en DynamoDB

El sistema debe permitir la creación, lectura, actualización y eliminación de órdenes en una tabla DynamoDB, expuestas a través de una API REST. Cada orden tiene un ID único, un estado, una fecha de creación y una lista de productos con sus cantidades. El sistema debe manejar correctamente los casos de error, como órdenes no encontradas o conflictos de actualización.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de ordenes sobre DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de órdenes

**Objetivo:** Configurar el entorno y permitir la creación de nuevas órdenes.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el entorno de desarrollo con Terraform para desplegar la infraestructura necesaria.
- Implementa la funcionalidad para crear nuevas órdenes en DynamoDB, asegurando que cada orden tenga un ID único y una fecha de creación válida.

**Entregable:** Entorno de desarrollo configurado y endpoint REST para crear órdenes.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para gestionar la infraestructura como código.
- Asegúrate de que cada orden creada tenga un ID único y una fecha de creación válida.

</details>

### Fase 2: Lectura y actualización de órdenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar órdenes existentes.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Desarrolla endpoints REST para leer y actualizar órdenes por su ID.
- Maneja correctamente los casos en los que la orden no existe o hay conflictos de actualización.

**Entregable:** Endpoints REST para leer y actualizar órdenes, con manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo manejar las actualizaciones concurrentes de la misma orden.
- Piensa en cómo comunicar los errores al usuario de la API.

</details>

### Fase 3: Eliminación de órdenes y manejo de casos borde

**Objetivo:** Implementar la funcionalidad para eliminar órdenes y manejar casos borde.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crea un endpoint REST para eliminar órdenes por su ID.
- Implementa la lógica para manejar casos borde, como la eliminación de órdenes con productos asociados.

**Entregable:** Endpoint REST para eliminar órdenes, con manejo de casos borde.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo manejar la eliminación de órdenes con productos asociados.
- Piensa en cómo asegurar que la eliminación sea idempotente.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se aplican en este reto?
- **paraQueSirve**: ¿Para qué sirve cada operación CRUD en el contexto de este reto?
- **comoSeUsa**: ¿Cómo se usan las operaciones CRUD para interactuar con la tabla DynamoDB?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir durante las operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de las operaciones CRUD en este reto?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo con Terraform.
- Implementación de endpoint REST para crear órdenes con ID único y fecha de creación válida.
- Implementación de endpoints REST para leer y actualizar órdenes, con manejo de errores.
- Implementación de endpoint REST para eliminar órdenes, con manejo de casos borde.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de órdenes | Validación de reglas de negocio y orquestación de creación | `app/src/application/services/create-order-service.ts:CreateOrderService` | POST /orders con datos válidos persiste una orden en estado PENDING y responde 201 con su identificador.; Una orden sin ítems o con cantidades no positivas se rechaza sin invocar la persistencia.; Las colisiones de identificador y los fallos de DynamoDB se traducen a errores controlados, sin exponer detalles internos. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de órdenes | Persistencia en DynamoDB, condiciones de escritura y mapeo de errores | `app/src/infrastructure/persistence/dynamo-order-repository.ts:DynamoOrderRepository` | POST /orders con datos válidos persiste una orden en estado PENDING y responde 201 con su identificador.; Una orden sin ítems o con cantidades no positivas se rechaza sin invocar la persistencia.; Las colisiones de identificador y los fallos de DynamoDB se traducen a errores controlados, sin exponer detalles internos. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de órdenes | Adaptación HTTP, validación de entrada y códigos de estado | `app/src/infrastructure/http/controllers/create-order-controller.ts:CreateOrderController` | POST /orders con datos válidos persiste una orden en estado PENDING y responde 201 con su identificador.; Una orden sin ítems o con cantidades no positivas se rechaza sin invocar la persistencia.; Las colisiones de identificador y los fallos de DynamoDB se traducen a errores controlados, sin exponer detalles internos. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Lectura y actualización de órdenes | Consulta por identidad y distinción de recursos inexistentes | `app/src/application/services/get-order-service.ts:GetOrderService` | GET /orders/:id devuelve 200 con la orden existente y 404 cuando no existe.; PATCH /orders/:id actualiza únicamente campos permitidos y conserva el identificador y la fecha de creación.; Las transiciones de estado inválidas, los identificadores inválidos y los conflictos de versión producen errores sin escrituras parciales. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Actualización parcial, transiciones de estado y concurrencia optimista | `app/src/application/services/update-order-service.ts:UpdateOrderService` | GET /orders/:id devuelve 200 con la orden existente y 404 cuando no existe.; PATCH /orders/:id actualiza únicamente campos permitidos y conserva el identificador y la fecha de creación.; Las transiciones de estado inválidas, los identificadores inválidos y los conflictos de versión producen errores sin escrituras parciales. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Exposición REST de consultas y actualizaciones con manejo de errores | `app/src/infrastructure/http/controllers/order-detail-controller.ts:OrderDetailController` | GET /orders/:id devuelve 200 con la orden existente y 404 cuando no existe.; PATCH /orders/:id actualiza únicamente campos permitidos y conserva el identificador y la fecha de creación.; Las transiciones de estado inválidas, los identificadores inválidos y los conflictos de versión producen errores sin escrituras parciales. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Eliminación de órdenes y manejo de casos borde | Eliminación condicionada y manejo de casos borde | — | DELETE /orders/:id elimina una orden PENDING existente y responde 204 sin cuerpo.; Una orden inexistente produce 404 y una orden que no admite eliminación produce 409, sin ejecutar el borrado.; Un fallo del repositorio nunca se presenta como una eliminación exitosa ni expone información interna. | — | — |
| f3 — Eliminación de órdenes y manejo de casos borde | Respuesta REST para eliminaciones y errores de negocio | — | DELETE /orders/:id elimina una orden PENDING existente y responde 204 sin cuerpo.; Una orden inexistente produce 404 y una orden que no admite eliminación produce 409, sin ejecutar el borrado.; Un fallo del repositorio nunca se presenta como una eliminación exitosa ni expone información interna. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
