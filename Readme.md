# WebShop — Fullstack E-Commerce Application

A full-stack e-commerce web application built with **Next.js** (frontend) and **Node.js + Express** (backend), featuring product management, user authentication, order processing, and Stripe payments.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Clone the Repository](#clone-the-repository)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Running with Docker (Database & Redis only)](#running-with-docker-database--redis-only)
- [Environment Variables](#environment-variables)
  - [Backend `.env`](#backend-env)
  - [Frontend `.env.local`](#frontend-env)
- [Database Migrations](#database-migrations)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Deployment](#deployment)
  - [Backend — Railway](#backend--railway)
  - [Frontend — Vercel](#frontend--vercel)
- [Features](#features)

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 16 | React framework with SSR/SSG |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| TanStack Query | Server state management |
| Axios | HTTP client |
| Stripe.js | Payment UI |
| React Toastify | Notifications |
| React Virtuoso | Virtualised lists |

### Backend
| Technology | Purpose |
|---|---|
| Node.js 20 + Express 5 | REST API server |
| TypeScript | Type safety |
| PostgreSQL (Neon) | Primary database |
| Redis (Upstash) | Caching |
| Cloudinary | Image storage |
| Stripe | Payment processing |
| JWT | Authentication |
| Zod | Request validation |
| bcrypt | Password hashing |
| Multer | File upload handling |

---

## Project Structure

### Backend

```
backend/
├── src/
│   ├── cache/                      # Redis cache service
│   ├── config/                     # App config (stripe, cloudinary, etc.)
│   ├── constants/                  # Shared constants (cache keys, etc.)
│   ├── controllers/                # Route handler logic
│   │   ├── auth.controller.ts
│   │   ├── checkout.controller.ts
│   │   ├── order.controller.ts
│   │   ├── product.controller.ts
│   │   └── user.controller.ts
│   ├── db/
│   │   └── database.ts             # PostgreSQL pool + connection check
│   ├── enums/                      # TypeScript enums
│   ├── middlewares/
│   │   ├── auth.middleware.ts      # JWT verification
│   │   ├── asyncControllerType.middleware.ts
│   │   ├── multer.middleware.ts    # Image upload (memory storage)
│   │   ├── ratelimiter.middleware.ts
│   │   └── role.middlleware.ts     # Role-based access control
│   ├── models/                     # TypeScript interfaces / models
│   ├── routes/
│   │   ├── auth.route.ts
│   │   ├── order.route.ts
│   │   ├── product.route.ts
│   │   ├── user.route.ts
│   │   └── webhook.route.ts
│   ├── scripts/
│   │   └── db_script.ts            # Database migration script
│   ├── services/                   # Business logic services
│   ├── types/                      # Shared TypeScript types
│   ├── uploads/                    # Temporary upload handling
│   ├── utils/                      # Helper utilities
│   ├── validators/                 # Zod validation schemas
│   └── index.ts                    # Express app entry point
├── dist/                           # Compiled output (git-ignored)
├── .dockerignore
├── .env                            # Local env (git-ignored)
├── .env.example
├── docker-compose.yml
├── Dockerfile
├── package.json
├── railway.json
└── tsconfig.json
```

### Frontend

```
frontend/
├── app/
│   ├── _providers/                 # React context providers
│   ├── (auth)/                     # Auth pages (login, register)
│   ├── (protected)/                # Protected pages (orders, account)
│   ├── (public)/                   # Public pages (home, products)
│   ├── unauthorized/               # 401 page
│   ├── error.tsx
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── src/
│   ├── @types/                     # Global TypeScript types
│   ├── component/                  # Reusable UI components
│   ├── config/                     # API config, axios instance
│   ├── context/                    # React context (auth, cart, etc.)
│   ├── features/
│   │   ├── admin/                  # Admin dashboard
│   │   ├── auth/                   # Login / Register forms
│   │   ├── cart/                   # Shopping cart
│   │   ├── checkout/               # Checkout flow
│   │   ├── home/                   # Homepage
│   │   ├── order/                  # Order history
│   │   └── products/               # Product listing & detail
│   ├── hooks/                      # Custom React hooks
│   ├── services/                   # API service functions
│   ├── shared/                     # Shared utilities
│   └── widgets/                    # Composite UI widgets
├── public/                         # Static assets
├── .env.local                      # Local env (git-ignored)
├── .env.example
└── package.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 20.0.0
- [pnpm](https://pnpm.io/) >= 10.19.0 — install with `npm install -g pnpm`
- [Docker](https://www.docker.com/) — for local PostgreSQL and Redis

---

### Clone the Repository

```bash
git clone https://github.com/your-username/firefleeb-webshop.git
cd firefleeb-webshop
```

---

### Backend Setup

```bash
cd backend

# Install dependencies
pnpm install

# Copy env file and fill in your values
cp .env.example .env

# Start local database and Redis (Docker)
docker compose up -d

# Run database migration
pnpm db:migrate:dev

# Start development server
pnpm dev
```

Backend runs on: `http://localhost:5000`

---

### Frontend Setup

```bash
cd frontend

# Install dependencies
pnpm install

# Copy env file and fill in your values
cp .env.example .env.local

# Start development server
pnpm dev
```

Frontend runs on: `http://localhost:3000`

---

### Running with Docker (Database & Redis only)

The `docker-compose.yml` spins up only PostgreSQL and Redis. The Node.js app runs directly on your machine.

```bash
# Start database and Redis
docker compose up -d

# Stop containers
docker compose down

# Stop and wipe all data (fresh start)
docker compose down -v
```

---

## Environment Variables

### Backend `.env`

```dotenv
# ================================
# Server
# ================================
BASE_PATH=/api
FRONTEND_ORIGIN=http://localhost:3000
NODE_ENV=development

# ================================
# Database (local Docker)
# ================================
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_db_password
DB_NAME=your_db_name

DATABASE_URL=postgresql://postgres:your_db_password@localhost:5432/your_db_name

# Database (Neon — production)
# DATABASE_URL=postgresql://neondb_owner:your_neon_password@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require

# ================================
# Auth
# ================================
JWT_SECRET=your_jwt_secret_min_32_chars
JWT_EXPIRES_IN=1d

# ================================
# Admin Credentials (password min 6 chars)
# ================================
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_password

# ================================
# Cloudinary
# ================================
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_URL=cloudinary://your_api_key:your_api_secret@your_cloud_name

# ================================
# Redis (local Docker)
# ================================
REDIS_URL=redis://localhost:6379

# Redis (Upstash — production)
# REDIS_URL=rediss://default:your_upstash_password@your-host.upstash.io:6379

# ================================
# Stripe
# ================================
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

### Frontend `.env.local`

```dotenv
# Development
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Production
# NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

---

## Database Migrations

The migration script creates all tables, indexes, triggers, and seeds the admin user from env vars.

```bash
# Development — runs TypeScript directly with tsx
pnpm db:migrate:dev

# Production — runs compiled JS
pnpm db:migrate
```

Re-running migrations is safe — all statements use `IF NOT EXISTS` and the admin insert uses `ON CONFLICT (email) DO NOTHING`.

---

## Available Scripts

### Backend

```bash
pnpm dev             # Start dev server with hot reload (tsx watch)
pnpm build           # Compile TypeScript → dist/
pnpm start           # Start production server (node dist/index.js)
pnpm db:migrate      # Run migration using compiled JS (production)
pnpm db:migrate:dev  # Run migration using tsx (development)
pnpm lint            # Run ESLint
pnpm lint:fix        # Run ESLint with auto-fix
```

### Frontend

```bash
pnpm dev             # Start Next.js dev server
pnpm build           # Build for production
pnpm start           # Start production server
pnpm lint            # Run ESLint
```

---

## API Reference

All routes are prefixed with `/api`.

Base URL (production): `https://firefleeb-webshop-production.up.railway.app`

---

### Health

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/health` | Server health check | Public |

---

### Auth — `/api/auth`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public (rate limited) |
| POST | `/api/auth/login` | Login and receive JWT token/cookie | Public (rate limited) |
| POST | `/api/auth/logout` | Logout and clear cookie | Public |

---

### Products — `/api/products`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products?search=chair` | Filter/search products collection | Public |
| POST | `/api/products` | Create a product with image upload | Admin only |
| GET | `/api/products/:id` | Get single product by unique ID | Public |
| PUT | `/api/products/:id` | Replace/update product state with image upload | Admin only |
| DELETE | `/api/products/:id` | Delete product | Admin only |

---

### Orders — `/api/orders`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/orders` | Create an order and Stripe payment intent | Auth required |
| GET | `/api/orders` | Get all orders | Admin only |
| GET | `/api/orders/me` | Get current user's orders | Auth required |
| GET | `/api/orders/:id` | Get order by unique ID | Auth required |

---

### Users — `/api/users`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/users` | Get all users | Admin only |
| GET | `/api/users/me` | Get current authenticated user | Auth required |

---

### Webhook — `/api/webhooks/stripe`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/webhooks/stripe` | Stripe webhook handler | Stripe signature |

The webhook listens for `payment_intent.succeeded` events and:
- Updates the order status to `paid`
- Decrements product stock based on order items
- Clears the products cache

---

## Deployment

### Backend — Railway

1. Push code to GitHub
2. Create a new project on [Railway](https://railway.app)
3. Connect your GitHub repository and set **Root Directory** to `backend`
4. Add all environment variables under the **Variables** tab (use Neon + Upstash URLs for production)
5. Railway auto-deploys on every push to `master`

Required Railway variables:
```
BASE_PATH
PORT
FRONTEND_ORIGIN
NODE_ENV
DATABASE_URL
JWT_SECRET
JWT_EXPIRES_IN
ADMIN_NAME
ADMIN_EMAIL
ADMIN_PASSWORD
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
CLOUDINARY_URL
REDIS_URL
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
```

---

### Frontend — Vercel

1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set **Root Directory** to `frontend`
4. Set **Framework Preset** to `Next.js`
5. Set **Install Command** to `pnpm install`
6. Add environment variables under **Settings → Environment Variables**:

```
NEXT_PUBLIC_API_URL=https://firefleeb-webshop-production.up.railway.app/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

7. Vercel auto-deploys on every push to `master`

---

## Features

- User registration and login with JWT token plus HTTP-only cookie fallback
- Role-based access control (admin / user)
- Admin dashboard for product and order management
- Product listing with robust search (PostgreSQL `tsvector` + GIN index + `ILIKE` fallback)
- Automatic `updated_at` timestamps via PostgreSQL triggers
- Image upload and storage via Cloudinary (memory storage with Multer)
- Shopping cart and checkout flow
- Stripe payment integration with webhook for payment confirmation
- Automatic stock decrement on successful payment
- Redis caching for product queries with safe fallback if Redis is unavailable
- Rate limiting on auth routes
- Security headers via Helmet
- CORS with strict origin allowlist
- Fully typed with TypeScript on both frontend and backend
- CI/CD pipeline: GitHub Actions → Railway (backend) + Vercel (frontend)
