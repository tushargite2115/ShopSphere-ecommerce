# ShopSphere architecture details

## Request flow
1. A shopper opens the site in a browser or installed PWA.
2. Nginx serves the static React application.
3. React calls the `/api` REST endpoints.
4. Nginx forwards API requests to Spring Boot.
5. Spring Boot validates input and applies business rules.
6. Spring Data JPA reads/writes MySQL.
7. After the order transaction is saved, the notification service attempts email delivery.
8. The API returns the order reference to the storefront.

## Network boundaries
- Public edge: HTTPS reverse proxy / load balancer only.
- Application: Spring Boot service, not directly exposed publicly in production.
- Data: MySQL in private network, never publicly exposed.
- SMTP: outbound connection to approved mail provider.
- Secrets: environment injection locally; AWS Secrets Manager or Parameter Store in AWS.

## Cross-platform strategy
The frontend is a responsive web application. It runs on modern browsers on Windows, macOS, Linux and Ubuntu. Android and iOS users can use it in their mobile browsers; supported browsers can install it as a PWA. This is not a native App Store / Play Store application. Native applications can be added later if required.

## Email event strategy
- Order placed: send a customer confirmation and an operational notification.
- Order creation rejected/failed: send an operational failure alert.
- SMTP errors are logged and do not reverse a successfully persisted order.
- For production reliability, replace synchronous email sending with a transactional outbox + queue and retry policy. Avoid sending duplicate alerts for every malformed public request; add rate limiting and abuse controls.

## Production hardening
- HTTPS and secure cookies where applicable
- Authentication and authorization
- Admin role and product management
- Payment provider hosted checkout and signed webhook verification
- Inventory locking/reservation
- Idempotency keys for order creation
- DB migrations (Flyway or Liquibase), not automatic schema update
- Rate limiting, WAF, validation, audit trail
- Managed database backups and restore tests
- Metrics, logs, traces and alerting
