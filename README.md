# ShopSphere — 3-Tier E-commerce Platform

ShopSphere is a responsive, installable Progressive Web App (PWA) storefront backed by a Spring Boot REST API and MySQL database.

## Architecture

```text
Browser / Installed PWA (Windows, macOS, Linux, Android, iOS)
                         |
                      HTTPS
                         |
                Nginx / Frontend
                React + TypeScript
                         |
                    /api/*
                         |
               Spring Boot REST API
               Validation + business logic
                    |          |
                  MySQL     SMTP provider
                 products   order notifications
                 orders
```

### Three tiers
1. **Presentation tier:** React + TypeScript + Vite. Responsive storefront, search, filters, cart and checkout. The PWA manifest allows supported browsers to install the site.
2. **Application tier:** Java 21 + Spring Boot. REST APIs, validation, product catalogue, order creation and notification handling.
3. **Data tier:** MySQL 8. Stores products and orders. Database credentials are injected through environment variables.

Nginx serves the compiled frontend and proxies `/api/` requests to the backend. In local Docker Compose, Mailpit captures email so you can test notifications without sending real email.

## Included in this starter
- Premium responsive storefront with seeded products
- Product search, category filtering and sorting
- Cart persisted in browser local storage
- Checkout form and order creation
- Success email to customer and notification mailbox
- Failure alert to notification mailbox when order processing fails
- Health endpoint, Dockerfiles, Docker Compose, Nginx config
- GitHub Actions workflow and Jenkins pipeline skeleton
- PWA manifest and service worker

## Important scope and production notes
This is a functional **MVP starter**, not yet a production commerce system. It intentionally does not collect or store card details. Checkout creates an order in `PENDING_PAYMENT` / `PLACED` demo mode; connect a payment provider (for example, Stripe or a locally supported provider) before accepting real payments. Before public production use, add customer authentication, admin product management, inventory reservation, payment webhooks, rate limiting, fraud controls, privacy/legal pages, backups, observability, and security review.

Email delivery depends on SMTP configuration. Mailpit is used only for local development. Use a real SMTP provider and an app-specific credential or provider API in deployment; never commit secrets.

## Requirements
- Docker Engine and Docker Compose v2
- Git
- For development without Docker: Java 21, Maven 3.9+, Node.js 20+

## Quick start (Windows / macOS / Linux)
1. Copy `.env.example` to `.env`.
2. Edit the values in `.env`. Keep the local Mailpit settings for initial testing.
3. Run:

```bash
docker compose up --build -d
docker compose ps
```

4. Open:
   - Storefront: http://localhost:8081
   - Mailpit inbox: http://localhost:8025
   - Backend health: http://localhost:8080/actuator/health

5. Add an item to the cart and place a test order. Check Mailpit for the customer confirmation and admin notification.

Stop the stack:

```bash
docker compose down
```

Remove local database data (destructive):

```bash
docker compose down -v
```

## Configure real email
Set these values in `.env`:
- `MAIL_HOST`, `MAIL_PORT`
- `MAIL_USERNAME`, `MAIL_PASSWORD`
- `MAIL_SMTP_AUTH`, `MAIL_SMTP_STARTTLS`
- `NOTIFICATION_EMAIL_TO`

For Gmail, use an app password where eligible, not your normal account password. Enable 2-Step Verification and generate an app password in your Google Account security settings. Some providers require a verified sender address. Set `MAIL_FROM` to an address permitted by your SMTP provider.

For local testing, leave the defaults: Mailpit receives messages at http://localhost:8025 and does not deliver them externally.

## Useful API endpoints
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/categories`
- `POST /api/orders`
- `GET /actuator/health`

Example order payload:

```json
{
  "customerName": "Demo Customer",
  "customerEmail": "customer@example.com",
  "shippingAddress": "1 Example Street, Tokyo",
  "items": [
    { "productId": 1, "quantity": 2 }
  ]
}
```

## Run without Docker
Backend:
```bash
cd backend
mvn spring-boot:run
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

When running the frontend dev server, Vite proxies `/api` to `http://localhost:8080`.

## Repository layout
```text
shopsphere-ecommerce/
├── backend/                 Spring Boot REST API
├── frontend/                React + TypeScript PWA
├── docker/                  Nginx reverse-proxy config
├── .github/workflows/       GitHub Actions CI
├── Jenkinsfile              Jenkins pipeline starter
├── docker-compose.yml       Local multi-container environment
├── .env.example             Environment variable template
└── README.md
```

## Next engineering milestones
1. Add authentication and customer accounts.
2. Add admin console and product CRUD.
3. Add payment provider integration and signed webhooks.
4. Add inventory management and transactional stock updates.
5. Add integration tests and end-to-end browser tests.
6. Provision AWS networking, ECR, ECS/EKS, RDS, secrets and TLS with Terraform.
7. Deploy via GitHub Actions/Jenkins and GitOps.
8. Add Prometheus/Grafana, centralized logs, alerts and backup/restore drills.
