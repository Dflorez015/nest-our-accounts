<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

## nestjs-hexagonal-crud — Documentación rápida

Proyecto de ejemplo que implementa un CRUD de usuarios con NestJS siguiendo una arquitectura hexagonal (Ports & Adapters).

Resumen rápido
- Lenguaje: TypeScript
- Framework: NestJS
- Propósito: Demostrar separación de responsabilidades entre Presentation, Application (Use Cases / Ports), Domain e Infrastructure.

## Cómo ejecutar (rápido)

```powershell
npm install
npm run start:dev
# pruebas unitarias
npm run test
```

## Arquitectura (visión rápida)

Mermaid: capas y flujo principal

```mermaid
flowchart LR
  Presentation[Presentation\nControllers / DTOs] -->|llama a| Application[Application\nUse-cases / Ports]
  Application -->|usa| Domain[Domain\nEntities / Value Objects]
  Application -->|depende de| Infrastructure[Infrastructure\nRepositories / DB Mappers]
  Infrastructure -->|persiste| Database[(Database)]
  classDef layer fill:#f3f4f6,stroke:#333,stroke-width:1px;
  class Presentation,Application,Domain,Infrastructure layer
```

Diagrama de carpetas (resumen)

```
src/
├─ main.ts               # bootstrap
├─ app.module.ts
├─ presentation/
│  └─ controllers/users.controller.ts
├─ application/
│  ├─ ports/             # interfaces (create/get/list/update/delete)
│  └─ use-cases/         # casos de uso (orquestación)
├─ domain/
│  ├─ entities/          # User entity
│  └─ value-objects/     # Email, UniqueId, UserName
├─ infrastructure/
│  ├─ database/          # entidades y mappers para DB
│  └─ repositories/      # implementaciones concretas (UserRepository)
└─ users/
   └─ users.module.ts
```

## Responsabilidades por carpeta
- `presentation/`: entrada HTTP, validación básica y DTOs.
- `application/`: casos de uso que implementan la lógica de orquestación y dependen de `ports`.
- `domain/`: entidades, reglas de negocio y value objects puros.
- `infrastructure/`: adaptadores concretos (DB, mappers, repositorios).

## Contrato mínimo (inputs/outputs)
- Input principal: DTOs HTTP (`create-user.dto.ts`, `update-user.dto.ts`).
- Output: `user-response.dto.ts` (representación serializable del `User`).
- Errores: validación -> HTTP 400; no encontrado -> HTTP 404; errores internos -> 500.

## Análisis breve del proyecto
- Implementa correctamente la separación hexagonal: `application/ports` define interfaces y `infrastructure/repositories` las implementaciones.
- Los value objects están en `domain/value-objects` (Email, UniqueId, UserName) lo cual facilita la invariancia.
- Los mappers en `infrastructure/database/mappers` separan la persistencia (DB entities) de las entidades del dominio.

Puntos a mejorar (opciones recomendadas)
- Añadir README por carpeta para documentar contratos de ports y shape de DTOs.
- Tests más exhaustivos para use-cases y repositorios (mock del port).
- CI básico (lint + tests) si se va a compartir/colaborar.

## Cómo contribuir / próximos pasos
1. Ejecutar `npm install` y `npm run test`.
2. Añadir tests para cada use-case en `application/use-cases`.
3. Documentar cada port en `application/ports` (propósitos y métodos).

## Estado de la solicitud
- Actualizar `README.md` con documentación concisa y diagramas: Done
- Analizar todo el proyecto y reflejar el análisis en el README: Done

---
Archivo generado/actualizado automáticamente. Si quieres, puedo:
- Añadir README separados por carpeta (sugerido).
- Generar un diagrama de secuencia para el flujo de creación de usuario.
