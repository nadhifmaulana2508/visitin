# Visitin backend

Laravel 13 REST API foundation for Visitin V2. The API prefix is `/api/v1`; implement endpoints only from FE/BE-approved contracts. The approved auth contract is [`contracts/auth-v1.yaml`](../contracts/auth-v1.yaml) v1.0.2.

## Requirements

- PHP 8.3 or newer with `pdo_mysql`
- Composer 2
- MySQL 8.4 or compatible MariaDB for local development

## Local setup

1. Create a database named `visitin` with `utf8mb4`.
2. Copy `.env.example` to `.env` and set local database credentials.
3. Run `composer install` and `php artisan key:generate`.
4. Run `php artisan migrate`.
5. In `local`, `php artisan db:seed` creates the three synthetic login users and role permissions.

## Authentication

- `GET /sanctum/csrf-cookie` sets the CSRF cookie.
- `GET /api/v1/auth/dummy-users` lists synthetic users in `local` and `testing` only.
- `POST /api/v1/auth/dummy-login` accepts `{ "user_id": "synthetic-ao-kredit" }` and establishes a session. Send the browser supplied `Origin` or `Referer`; login is rejected with `400` if the request is not a first-party stateful request.
- `GET /api/v1/auth/me` and `POST /api/v1/auth/logout` require the Sanctum session.

For the local FE origin, set `FRONTEND_ORIGIN=http://localhost:5173` and keep the frontend and API on the same top-level site. The session cookie is named `visitin_session`; production defaults to `Secure`, `HttpOnly`, and `SameSite=Lax`.

Dummy users use reserved `example.test` addresses, have random unusable passwords, and are never seeded in production. The API does not return email addresses, passwords, bearer tokens, or permission lists.

The `branches` master table stores code, name, and active status; local/testing seeding creates only the synthetic `BRANCH-DEMO` row. Protect future business routes with `auth:sanctum`, then Spatie's `permission:` or `role:` middleware and `assignment:{type},{routeParameter}`. For collection routes, filter the query with `User::activeAssignments()`; never treat a role as a substitute for record assignment.

## Checks

- `composer test`
- `vendor/bin/pint --test`
- `composer validate`

CI runs the backend migration and test suite against MySQL 8.4. `phpunit.xml` uses SQLite in-memory when no database connection is supplied, so unit tests remain isolated.
