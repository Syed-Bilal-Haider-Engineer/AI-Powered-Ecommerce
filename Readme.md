# WebShop — Full-Stack E-Commerce with an AI Shopping Copilot

> **Learning project.** I built WebShop to learn full-stack product engineering end to end: a Next.js storefront, an Express and PostgreSQL API, Stripe payments, Redis caching, and an AI shopping assistant built on LlamaIndex and Gemini. It works as a reference and portfolio project. Review the security, payment, and data handling before using any of it in production.

![WebShop storefront home page](./docs/images/webshop-home.png)

WebShop is an online store for products from independent makers. Customers browse and search the catalogue, keep a cart as guests, sign in, pay with Stripe, and track their orders. Admins manage products and images. A chat copilot answers product questions, compares items, and suggests cart changes that the customer must approve.

**Frontend:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · TanStack Query · Axios
**Backend:** Node.js · Express 5 · TypeScript (ESM) · PostgreSQL (`pg`) · Redis · Zod · Stripe · Cloudinary
**AI:** Google Gemini 2.5 Flash · LlamaIndex (vector index and tools) · `@google/genai`

---

## Table of contents

1. [Features](#features)
2. [Architecture](#architecture)
3. [AI Shopping Copilot](#ai-shopping-copilot)
4. [Project structure](#project-structure)
5. [Quick start](#quick-start-local-development)
6. [Environment variables](#environment-variables)
7. [API overview](#api-overview)
8. [Run commands](#run-commands-reference)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)
11. [What I learned](#what-i-learned)

---

## Features

- Product listing, product detail pages, and live search (PostgreSQL full-text search plus `ILIKE`)
- A guest cart saved in `localStorage` and kept in the browser until checkout
- JWT authentication with a Bearer token and an HTTP-only cookie fallback
- Profile page, order history, and a role-based admin dashboard
- Stripe PaymentIntents checkout, with the order confirmed by the Stripe webhook
- Redis caching for products, with a graceful fallback when Redis is down
- Admin create, update, and delete for products, with Cloudinary image uploads
- **AI Shopping Copilot:** conversational search, recommendations, comparisons, stock checks, order lookup, and cart changes that need customer approval

---

## Architecture

### System overview

```mermaid
flowchart LR
    subgraph Browser["Browser"]
        UI["Next.js storefront<br/>React 19 + Tailwind"]
        Cart["Cart context<br/>(localStorage)"]
        Chat["Chat widget<br/>(Copilot UI)"]
        StripeJS["Stripe Elements"]
    end

    subgraph API["Express 5 API (port 5000)"]
        MW["Middleware<br/>CORS · Helmet · JWT · rate limit · Zod"]
        Routes["Routes → Controllers → Services → Models"]
        Copilot["Copilot module<br/>agent loop · tools · RAG"]
        Webhook["Stripe webhook<br/>(raw body)"]
    end

    PG[("PostgreSQL<br/>users · products · orders<br/>copilot_* tables")]
    Redis[("Redis<br/>product cache")]
    Stripe["Stripe API"]
    Cloud["Cloudinary"]
    Gemini["Google Gemini<br/>chat + embeddings"]

    UI -->|Axios /api| MW
    Chat -->|/api/copilot| MW
    Cart -.->|cart snapshot| Chat
    MW --> Routes
    MW --> Copilot
    Routes --> PG
    Routes --> Redis
    Routes -->|PaymentIntent| Stripe
    Routes -->|image upload| Cloud
    Copilot --> PG
    Copilot --> Gemini
    StripeJS -->|card payment| Stripe
    Stripe -->|payment_intent.succeeded| Webhook
    Webhook --> PG
```

### Backend layers

The API follows a layered structure, and each layer only calls the one below it.

| Layer | Folder | Responsibility |
|-------|--------|----------------|
| Entry | `src/index.ts` | Express app, CORS, Helmet, health checks, route mounting, error handler |
| Middleware | `src/middlewares/` | JWT auth, optional auth, role check, rate limits, Multer uploads, async errors |
| Routes | `src/routes/` | URL to controller mapping |
| Controllers | `src/controllers/` | Read the request, validate it with Zod, shape the HTTP response |
| Services | `src/services/` | Business logic: products, search, orders, checkout, payments, users |
| Models | `src/models/` | Raw SQL queries through `pg` (no ORM) |
| Infrastructure | `src/db/`, `src/cache/`, `src/config/` | Postgres pool, Redis wrapper, Stripe, Cloudinary, Gemini clients |
| Copilot | `src/copilot/` | AI agent, tools, catalogue index, chat memory |

### Frontend layers

| Layer | Folder | Responsibility |
|-------|--------|----------------|
| Routes | `app/` | App Router pages grouped as `(public)`, `(auth)`, and `(protected)` |
| Providers | `app/_providers/` | TanStack Query client and app-wide providers |
| Features | `src/features/` | Feature modules: auth, products, cart, checkout, order, profile, admin, chatbot, home |
| Services | `src/services/` | Typed API clients built on a shared Axios instance |
| State | `src/context/` | Cart context saved to `localStorage` |
| Shared | `src/shared/`, `src/widgets/` | API client, utilities, navbar, footer |

### Checkout and payment flow

The client sends product IDs and quantities. The server reads prices from the database, so a changed price in the browser has no effect. Stock goes down and the order becomes `paid` only after Stripe confirms the payment through the webhook.

```mermaid
sequenceDiagram
    participant C as Customer (browser)
    participant API as Express API
    participant DB as PostgreSQL
    participant S as Stripe

    C->>API: POST /api/orders { items: [id, qty] }
    API->>DB: Read current prices and stock
    API->>DB: Insert order (status = pending)
    API->>S: Create PaymentIntent (server-side total)
    S-->>API: client_secret
    API-->>C: client_secret
    C->>S: Confirm card payment (Stripe Elements)
    S->>API: Webhook payment_intent.succeeded
    API->>DB: Mark order paid, decrement stock
```

### Authentication

- `POST /auth/login` returns a JWT. The frontend stores it as `webshop_access_token` and sends it as `Authorization: Bearer …`. An HTTP-only cookie also works as a fallback.
- `authMiddleware` protects `/orders` and `/users`. The role middleware limits product writes to admins.
- `optionalAuthMiddleware` on `/copilot` attaches the user when a valid token is present, so guests can chat and signed-in customers can ask about their orders.

---

## AI Shopping Copilot

The chat bubble in the bottom-right corner of the storefront opens the copilot.

### What it can do

- Search the catalogue in natural language, for example "a gift under €100"
- Recommend up to three products and explain each choice using real catalogue data
- Compare two to four products
- Check stock for a product
- Answer questions about published product details and store notes
- Show the signed-in customer's recent orders
- Propose adding, updating, removing, or clearing cart items, which the customer then approves or declines in the chat

### Safety rules

- The AI can only call an allowlist of six tools. Every tool input is validated with Zod.
- **It never changes prices, stock, payment status, or orders.** None of the tools can write to those tables.
- Cart changes are only proposals. A proposal is stored as a `pending` row. Approving it re-checks the live price and stock, then returns a cart change that the browser's cart context applies.
- `get_my_orders` uses the user ID from the JWT and has no user ID argument.
- Each message can make at most eight tool calls, and the copilot allows 30 requests per 10 minutes per client.
- A guest session binds to the first user who signs in with it, so another user cannot continue that conversation.
- Logs are structured JSON and leave out full message bodies.

### How a chat message is handled

```mermaid
sequenceDiagram
    participant W as Chat widget
    participant API as /api/copilot/chat
    participant Mem as copilot_sessions / messages
    participant RAG as Hybrid retrieval
    participant G as Gemini 2.5 Flash
    participant T as Shopping tools
    participant DB as PostgreSQL

    W->>API: { message, sessionId?, cart: [id, qty] }
    API->>Mem: Open session, load last 8 messages
    API->>RAG: Prefetch matching products
    RAG->>DB: Full-text and ILIKE search
    RAG->>RAG: LlamaIndex vector search (Gemini embeddings)
    API->>G: System prompt + history + catalogue + cart
    loop Up to 6 tool rounds
        G-->>API: functionCall (with thoughtSignature)
        API->>T: Run allowlisted tool
        T->>DB: Read only (or insert a pending cart action)
        T-->>API: Tool result
        API->>G: Original call parts + functionResponse
    end
    G-->>API: Final answer
    API->>Mem: Save assistant message, product cards, pending action
    API-->>W: Answer + product cards + approval card
    W->>API: POST /actions/:id/decision (approve or reject)
    API-->>W: Cart change for the browser to apply
```

### Building blocks

| Piece | File | Notes |
|-------|------|-------|
| Agent loop | `copilot/shopping-agent.ts` | Gemini function calling through `@google/genai`. It sends the model's original function-call parts back so the `thoughtSignature` is kept. |
| Tools | `copilot/shopping.tools.ts` | `search_catalogue`, `get_product_details`, `check_stock`, `compare_products`, `propose_cart_change`, `get_my_orders`, defined with LlamaIndex `tool()` and Zod |
| RAG index | `copilot/catalogue-index.ts` | In-memory LlamaIndex `VectorStoreIndex` with one document per product plus a store-knowledge document, using `gemini-embedding-001`. It rebuilds when the products change. |
| Hybrid search | `copilot/catalogue.ts` | Combines the existing `ProductSearchService` with semantic matches. Keyword search still works if embeddings fail. |
| Memory | `copilot/copilot.repository.ts`, `copilot.schema.ts` | `copilot_sessions`, `copilot_messages`, and `copilot_actions` tables in PostgreSQL |
| Request context | `copilot/turn-context.ts` | `AsyncLocalStorage` keeps each request's session, user, and tool count separate |
| Fallback | `copilot/copilot.service.ts` | If the agent fails or times out after 35 seconds, a plain Gemini answer from catalogue context is returned. That answer never claims a cart change. |
| UI | `frontend/src/features/chatbot/` | Chat widget, product cards, approval card, and session saved in `localStorage` |

The older `POST /api/chat` endpoint still exists as a simple Gemini proxy.

---

## Project structure

```
Ecommerce/
├── backend/                     # Express REST API
│   ├── src/
│   │   ├── index.ts             # App entry, middleware, route mounting
│   │   ├── config/              # Stripe, Cloudinary, Gemini, HTTP config
│   │   ├── db/                  # PostgreSQL pool
│   │   ├── cache/               # Redis wrapper
│   │   ├── routes/              # auth, products, orders, users, chat, copilot, webhook
│   │   ├── controllers/         # HTTP handlers
│   │   ├── services/            # Business logic (search, checkout, payment…)
│   │   ├── models/              # SQL queries
│   │   ├── middlewares/         # Auth, roles, rate limits, uploads, errors
│   │   ├── validators/          # Zod schemas
│   │   ├── copilot/             # AI Shopping Copilot module
│   │   └── scripts/db_script.ts # Migration + seed
│   ├── docker-compose.yml       # Local PostgreSQL + Redis
│   └── .env.example
│
├── frontend/                    # Next.js App Router
│   ├── app/
│   │   ├── (public)/            # Home, products, product detail
│   │   ├── (auth)/              # Login, signup
│   │   ├── (protected)/         # Checkout, orders, profile, admin
│   │   └── _providers/          # React Query provider
│   ├── src/
│   │   ├── features/            # auth, cart, checkout, chatbot, products…
│   │   ├── services/            # API clients (incl. copilot.service.ts)
│   │   ├── context/             # Cart context
│   │   ├── shared/              # Axios client, utilities
│   │   └── widgets/             # Navbar, footer
│   └── .env.example
│
├── docs/images/                 # README screenshots
├── FIXES_APPLIED.md             # QA fixes log
└── Readme.md
```

---

## Quick start (local development)

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | >= 20 |
| npm or pnpm | npm 10+ or pnpm 10+ |
| Docker Desktop | For local PostgreSQL and Redis |

The commands below use npm. Swap in `pnpm` if you prefer it.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/firefleeb-webshop.git
cd firefleeb-webshop
```

### 2. Start PostgreSQL and Redis with Docker

```bash
cd backend
cp .env.example .env
docker compose up -d
```

Docker exposes PostgreSQL on **port 5436** and Redis on **6379**. To use the local database, set this in `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5436/YOUR_DB_NAME
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=YOUR_DB_NAME
REDIS_URL=redis://localhost:6379
```

A hosted PostgreSQL connection string, such as Neon, also works in `DATABASE_URL`. When it is set, the API uses it instead of the Docker database.

### 3. Run the backend

```bash
cd backend
npm install
npm run db:migrate:dev   # creates tables (including copilot_*) and seeds admin + demo products
npm run dev              # http://localhost:5000
```

Check that it is running:

```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/products
```

### 4. Run the frontend in a new terminal

```bash
cd frontend
cp .env.example .env.local
npm install --legacy-peer-deps   # react-credit-cards still declares React 16 as a peer
npm run dev                      # http://localhost:3000
```

### 5. Open the app

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Storefront (the chat bubble is in the bottom-right corner) |
| http://localhost:5000/health | API health |
| http://localhost:5000/api/products | Product API |

**Demo admin login**

```
Email:    admin@example.com
Password: Admin123!
```

These values come from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`. Set them before running the migration.

---

## Environment variables

### Backend — `backend/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | Server port (5000 locally) |
| `BASE_PATH` | Yes | API prefix, for example `/api` |
| `FRONTEND_ORIGIN` | Yes | Allowed CORS origin, for example `http://localhost:3000` |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `DB_PASSWORD` / `DB_NAME` | For Docker | Used by `docker-compose.yml` for the local Postgres container |
| `JWT_SECRET` | Yes | At least 32 characters |
| `JWT_EXPIRES_IN` | No | Defaults to `1d` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Yes | Seeded admin account |
| `REDIS_URL` | Yes | `redis://localhost:6379` locally |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key. The server does not start without it. |
| `STRIPE_WEBHOOK_SECRET` | For checkout | Stripe webhook signing secret |
| `CLOUDINARY_*` | For admin uploads | Image storage |
| `GEMINI_API_KEY` | For AI features | Enables the copilot and the legacy chat endpoint |
| `COPILOT_MODEL` | No | Gemini model for the copilot. Defaults to `gemini-2.5-flash`. |
| `COPILOT_VERBOSE` | No | Set to `true` for more detailed copilot logs |

### Frontend — `frontend/.env.local`

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | Backend URL including `/api` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | For checkout | Stripe publishable key |

---

## API overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | Public | Health check (also at `/api/health`) |
| POST | `/auth/register` | Public | Sign up |
| POST | `/auth/login` | Public | Log in |
| POST | `/auth/logout` | Public | Log out |
| GET | `/users/me` | User | Current user |
| GET | `/products` | Public | List products |
| GET | `/products?search=chair` | Public | Search products |
| GET | `/products/:id` | Public | Product detail |
| POST | `/products` | Admin | Create product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| POST | `/orders` | User | Create order + PaymentIntent |
| GET | `/orders/me` | User | My orders |
| POST | `/webhooks/stripe` | Stripe | Payment webhook (raw body) |
| POST | `/chat` | Public | Legacy Gemini chat proxy |
| POST | `/copilot/chat` | Optional | Send a message: `{ message, sessionId?, cart? }` |
| GET | `/copilot/sessions/:sessionId` | Optional | Load chat history |
| POST | `/copilot/actions/:actionId/decision` | Optional | Approve or reject a cart proposal: `{ sessionId, decision }` |

---

## Run commands reference

### Backend (`/backend`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server with hot reload (port 5000) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the production build |
| `npm run db:migrate:dev` | Run migrations and seed data (development) |
| `npm run db:migrate` | Run migrations from `dist/` (production) |
| `npm run lint` | ESLint |
| `docker compose up -d` | Start PostgreSQL and Redis |
| `docker compose down` | Stop the containers |
| `docker compose down -v` | Stop the containers and delete the database volume |

### Frontend (`/frontend`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js dev server (port 3000) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

---

## Deployment

### Backend (Railway or Render)

1. Set the root directory to `backend`.
2. Add every variable from `backend/.env.example`, including `GEMINI_API_KEY` for the copilot.
3. Use managed PostgreSQL (`DATABASE_URL`) and Redis (`REDIS_URL`).
4. Build with `npm run build`, then run the migration with `npm run db:migrate`.
5. Use `npm start` as the start command.

### Frontend (Vercel)

1. Set the root directory to `frontend`.
2. Choose **Next.js** as the framework.
3. Use `npm install --legacy-peer-deps` as the install command.
4. Add these environment variables:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

5. Redeploy whenever the backend URL changes.

### Pre-push checklist

1. `npm run build` passes in both `backend/` and `frontend/`.
2. Backend `/health` and `/api/products` return data.
3. Login works with `admin@example.com` / `Admin123!`.
4. Search, cart, checkout, profile, and the chat copilot work on the deployed URLs.
5. `NEXT_PUBLIC_API_URL` points to the live backend `/api`.

See also **[FIXES_APPLIED.md](./FIXES_APPLIED.md)**.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `password authentication failed` (Postgres) | Run `docker compose down -v && docker compose up -d`, then `npm run db:migrate:dev` |
| `Neither apiKey nor config.authenticator provided` | Set `STRIPE_SECRET_KEY` in `backend/.env` |
| Port 5000 in use | Stop the old backend process or change `PORT` in `.env` |
| Products never load | Check `NEXT_PUBLIC_API_URL` and the backend health endpoint |
| Login works but the navbar is empty | Hard refresh and make sure `/users/me` returns the user |
| Checkout redirects to home | Log in from the cart link (`/login?redirect=/checkout`) |
| Stripe errors | Set valid test keys in both the frontend and backend env files |
| Chat says the assistant is not configured | Set a real `GEMINI_API_KEY` and restart the backend |
| `ERESOLVE` during frontend install | Use `npm install --legacy-peer-deps` |
| `llamaindex was already imported` warning on boot | This is harmless. Two LlamaIndex package copies are loaded, and the server still starts. |

---

## What I learned

This learning project covered:

- Structuring an Express API into routes, controllers, services, and models with raw SQL
- Using JWT authentication with Bearer tokens, cookie fallback, and role-based access
- Keeping payments safe: totals are calculated on the server, and orders are confirmed only by the Stripe webhook
- Caching with Redis without depending on it
- Building a Next.js App Router frontend with route groups, React Query, and a client-side cart
- Building an AI agent with tool calling, hybrid RAG (keyword plus vector search), chat memory in PostgreSQL, and approval before any cart change
- Handling Gemini details such as JSON Schema limits in tool definitions, embedding model changes, and thought signatures in multi-step function calling

---

## License

ISC
