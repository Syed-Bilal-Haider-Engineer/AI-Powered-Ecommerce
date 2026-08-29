# WebShop — Full-Stack E-Commerce

A portfolio-grade e-commerce application with product browsing, search, guest cart, authentication, Stripe checkout, order history, admin product management, and an optional AI chat assistant.

**Frontend:** Next.js 16 · React 19 · TypeScript · Tailwind CSS · TanStack Query  
**Backend:** Node.js · Express 5 · PostgreSQL · Redis · Stripe · Cloudinary

> For a deep dive into how the system is designed, read **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

---

## Live demo URLs (configure after deploy)

| Service  | Example URL |
|----------|-------------|
| Frontend | `https://your-app.vercel.app` |
| Backend  | `https://your-api.railway.app/api` |
| Health   | `https://your-api.railway.app/health` |

---

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | >= 20 |
| pnpm | >= 10 |
| Docker Desktop | For local PostgreSQL + Redis |

Install pnpm globally if needed:

```bash
npm install -g pnpm
```

---

## Quick start (local development)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/firefleeb-webshop.git
cd firefleeb-webshop
```

### 2. Start database and Redis (Docker)

```bash
cd backend
cp .env.example .env
docker compose up -d
```

Docker exposes PostgreSQL on **port 5436** (not 5432). Update `DATABASE_URL` in `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5436/YOUR_DB_NAME
DB_PORT=5436
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=YOUR_DB_NAME
```

### 3. Run backend

```bash
cd backend
pnpm install
pnpm db:migrate:dev    # creates tables + seeds admin + demo products
pnpm dev               # http://localhost:5000
```

Verify:

```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/products
```

### 4. Run frontend (new terminal)

```bash
cd frontend
cp .env.example .env.local
pnpm install
pnpm dev               # http://localhost:3000
```

Set in `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### 5. Open the app

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Storefront |
| http://localhost:5000/health | API health |
| http://localhost:5000/api/products | Product API |

**Demo admin login**

```
Email:    admin@example.com
Password: Admin123!
```

(Set via `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env` before migration.)

---

## Run commands reference

### Backend (`/backend`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with hot reload (port 5000) |
| `pnpm build` | Compile TypeScript to `dist/` |
| `pnpm start` | Run production build |
| `pnpm db:migrate:dev` | Run migrations + seed (development) |
| `pnpm db:migrate` | Run migrations (production, uses `dist/`) |
| `pnpm lint` | ESLint |
| `docker compose up -d` | Start PostgreSQL + Redis |
| `docker compose down` | Stop containers |
| `docker compose down -v` | Stop and wipe database volume |

### Frontend (`/frontend`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Next.js dev server (port 3000) |
| `pnpm build` | Production build |
| `pnpm start` | Serve production build |
| `pnpm lint` | ESLint |

---

## Project structure

```
firefleeb-webshop/
├── backend/                 # Express REST API
│   ├── src/
│   │   ├── controllers/     # HTTP handlers
│   │   ├── services/        # Business logic
│   │   ├── routes/          # API routes
│   │   ├── middlewares/     # Auth, roles, errors
│   │   ├── models/          # DB queries
│   │   ├── cache/           # Redis wrapper
│   │   └── index.ts         # App entry
│   ├── docker-compose.yml   # Postgres + Redis only
│   └── .env.example
│
├── frontend/                # Next.js App Router
│   ├── app/                 # Routes & layouts
│   ├── src/
│   │   ├── features/        # Feature modules (auth, cart, checkout…)
│   │   ├── services/        # API clients
│   │   ├── context/         # Cart context
│   │   ├── hooks/           # Shared hooks
│   │   └── widgets/         # Navbar, footer
│   └── .env.example
│
├── ARCHITECTURE.md          # System design & flows (read this to learn)
├── FIXES_APPLIED.md         # QA fixes after interview feedback
└── README.md
```

---

## Environment variables

### Backend — `backend/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | Server port (5000 locally) |
| `BASE_PATH` | Yes | API prefix, e.g. `/api` |
| `FRONTEND_ORIGIN` | Yes | CORS origin, e.g. `http://localhost:3000` |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Min 32 characters |
| `JWT_EXPIRES_IN` | No | Default `1d` |
| `ADMIN_EMAIL` | Yes | Seeded admin email |
| `ADMIN_PASSWORD` | Yes | Seeded admin password |
| `REDIS_URL` | Yes | `redis://localhost:6379` locally |
| `STRIPE_SECRET_KEY` | For checkout | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | For checkout | Stripe webhook signing secret |
| `CLOUDINARY_*` | For admin uploads | Image storage |
| `GEMINI_API_KEY` | Optional | AI chatbot |

### Frontend — `frontend/.env.local`

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | Backend URL including `/api` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | For checkout | Stripe publishable key |

---

## Main features

- Product listing, detail pages, and live search (PostgreSQL full-text + `ILIKE`)
- Guest shopping cart persisted in `localStorage`
- JWT auth (Bearer token + HTTP-only cookie fallback)
- Profile page, order history, role-based admin dashboard
- Stripe payment flow with webhook confirmation
- Redis caching for products (graceful fallback if Redis is down)
- Admin CRUD for products with Cloudinary image upload
- Optional Gemini-powered chat widget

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
| POST | `/orders` | User | Create order + payment intent |
| GET | `/orders/me` | User | My orders |
| POST | `/webhooks/stripe` | Stripe | Payment webhook |

Full design details: **[ARCHITECTURE.md](./ARCHITECTURE.md)**

---

## Deployment

### Backend (Railway / Render)

1. Set root directory to `backend`
2. Add all variables from `backend/.env.example`
3. Use managed PostgreSQL (`DATABASE_URL`) and Redis (`REDIS_URL`)
4. Run migration: `pnpm db:migrate`
5. Start command: `pnpm start`

### Frontend (Vercel)

1. Set root directory to `frontend`
2. Framework: **Next.js**
3. Install command: `pnpm install`
4. Environment variables:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

5. Redeploy after every backend URL change

### Pre-push checklist

1. `pnpm build` passes in both `backend/` and `frontend/`
2. Backend `/health` and `/api/products` return data
3. Login works (`admin@example.com` / `Admin123!`)
4. Search, cart, checkout, and profile flows work on deployed URLs
5. `NEXT_PUBLIC_API_URL` points to live backend `/api`

See also: **[FIXES_APPLIED.md](./FIXES_APPLIED.md)**

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `password authentication failed` (Postgres) | Run `docker compose down -v && docker compose up -d`, then `pnpm db:migrate:dev` |
| Port 5000 in use | Stop old backend process or change `PORT` in `.env` |
| Products never load | Check `NEXT_PUBLIC_API_URL` and backend health |
| Login works but navbar empty | Hard refresh; ensure backend `/users/me` returns user |
| Checkout redirects to home | Log in via cart link (`/login?redirect=/checkout`) |
| Stripe errors | Set valid test keys in both frontend and backend `.env` |

---

## License

ISC
