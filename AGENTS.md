# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de órdenes en DynamoDB**.

| | |
|---|---|
| Tema | CRUD de ordenes sobre DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera con puertos y adaptadores: servicios de aplicación y modelo de dominio independientes de Express y AWS, adaptadores HTTP de entrada y un adaptador de salida DynamoDB con escrituras condicionales y concurrencia optimista. |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de órdenes**: Entorno de desarrollo configurado y endpoint REST para crear órdenes.
- **Fase 2 — Lectura y actualización de órdenes**: Endpoints REST para leer y actualizar órdenes, con manejo de errores.
- **Fase 3 — Eliminación de órdenes y manejo de casos borde**: Endpoint REST para eliminar órdenes, con manejo de casos borde.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `app/src/application/services/create-order-service.ts` — La pieza p1 (Validación de reglas de negocio y orquestación de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p2 (Persistencia en DynamoDB, condiciones de escritura y mapeo de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/http/controllers/create-order-controller.ts` — La pieza p3 (Adaptación HTTP, validación de entrada y códigos de estado, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/services/get-order-service.ts` — La pieza p4 (Consulta por identidad y distinción de recursos inexistentes, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/services/update-order-service.ts` — La pieza p5 (Actualización parcial, transiciones de estado y concurrencia optimista, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/http/controllers/order-detail-controller.ts` — La pieza p6 (Exposición REST de consultas y actualizaciones con manejo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/services/delete-order-service.ts` — absorbida: fuga de la pieza p1
- [ ] `app/src/infrastructure/http/controllers/delete-order-controller.ts` — absorbida: fuga de la pieza p3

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (5)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `app/src/infrastructure/http/controllers/delete-order-controller.ts` — `Response.end`
      Se invoca `end` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/infrastructure/http/controllers/delete-order-controller.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/infrastructure/http/middleware/error-handler.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/app.ts` — `Response.setHeader`
      Se invoca `setHeader` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/app.ts` — `Response.status`
      Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (39)

- `app/package.json`
- `app/tsconfig.json`
- `app/src/domain/models/order.ts`
- `app/src/domain/errors/application-errors.ts`
- `app/src/domain/ports/order-repository.ts`
- `app/src/domain/ports/order-use-cases.ts`
- `app/src/application/dto/order-dto.ts`
- `app/src/application/services/create-order-service.ts`
- `app/src/infrastructure/persistence/dynamo-order-repository.ts`
- `app/src/infrastructure/http/controllers/create-order-controller.ts`
- `app/src/application/services/get-order-service.ts`
- `app/src/application/services/update-order-service.ts`
- `app/src/infrastructure/http/controllers/order-detail-controller.ts`
- `app/src/acceptance/f1.test.ts`
- `app/src/acceptance/f2.test.ts`
- `app/src/application/services/delete-order-service.ts`
- `app/src/infrastructure/config/env.ts`
- `app/src/infrastructure/persistence/dynamodb-client.ts`
- `app/src/infrastructure/http/controllers/delete-order-controller.ts`
- `app/src/infrastructure/http/middleware/error-handler.ts`
- `app/src/infrastructure/http/routes/order-routes.ts`
- `app/src/infrastructure/config/container.ts`
- `app/src/app.ts`
- `app/src/server.ts`
- `app/src/main.ts`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/variables.tf`
- `infra/modules/orders/variables.tf`
- `infra/modules/orders/dynamodb.tf`
- `infra/modules/orders/iam.tf`
- `infra/modules/orders/outputs.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/README.md`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `app` (presente)
- `app/.` (ausente)
- `app/src` (presente)
- `app/src/domain/models` (presente)
- `app/src/domain/errors` (presente)
- `app/src/domain/ports` (presente)
- `app/src/application/dto` (presente)
- `app/src/application/services` (presente)
- `app/src/infrastructure/config` (presente)
- `app/src/infrastructure/persistence` (presente)
- `app/src/infrastructure/http/controllers` (presente)
- `app/src/infrastructure/http/middleware` (presente)
- `app/src/infrastructure/http/routes` (presente)
- `infra` (presente)
- `infra/.` (ausente)
- `infra/modules/orders` (presente)
- `infra/environments/dev` (presente)

## Verificacion

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders init -backend=false && terraform validate && terraform -chdir=modules/orders validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal ligera con puertos y adaptadores: servicios de aplicación y modelo de dominio independientes de Express y AWS, adaptadores HTTP de entrada y un adaptador de salida DynamoDB con escrituras condicionales y concurrencia optimista.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB expuesto por una API REST (corrida e2e c1-1)
- Mision: Persistir y consultar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
