# Visitin backend

Laravel 13 REST API foundation for Visitin V2. The API prefix is `/api/v1`; implement endpoints only from FE/BE-approved contracts. The approved auth contract is [`contracts/auth-v1.yaml`](../contracts/auth-v1.yaml).

## Requirements

- PHP 8.3 or newer with `pdo_mysql`
- Composer 2
- MySQL 8.4 or compatible MariaDB for local development

## Local setup

1. Create a database named `visitin` with `utf8mb4`.
2. Copy `.env.example` to `.env` and set local database credentials.
3. Run `composer install` and `php artisan key:generate`.
4. Run `php artisan migrate`.

## Checks

- `composer test`
- `vendor/bin/pint --test`
- `composer validate`

CI runs the backend migration and test suite against MySQL 8.4. `phpunit.xml` uses SQLite in-memory when no database connection is supplied, so unit tests remain isolated.
