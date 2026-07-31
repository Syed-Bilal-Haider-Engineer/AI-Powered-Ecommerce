# Fixes Applied After Interview Feedback

## Main feedback addressed

The interviewer reported that the deployed instance had unreliable core flows:

- Login was inconsistent.
- Products could not be added to the cart from listing or detail pages.
- Search returned no results.
- The search bar disappeared after use.
- The backend might not have been fully connected to the Vercel deployment.

## Corrections made

### 1. Deployment/backend connection

- Backend now uses `PORT` from the hosting provider instead of hardcoded `5000` only.
- Backend now supports both `BASE_PATH` and legacy `BASE_URL`.
- PostgreSQL now uses `DATABASE_URL` correctly in production, including SSL for Neon/Railway-style deployments.
- CORS is more reliable for Vercel production and preview domains.
- Redis cache failures no longer break core product/auth/order requests.
- Removed committed `.env` files from the corrected zip. Use `.env.example` and platform environment variables instead.

### 2. Authentication reliability

- Login/signup now return an `accessToken` and also set the secure HTTP-only cookie.
- Frontend now stores the token and sends it as `Authorization: Bearer <token>`.
- Backend accepts either the cookie token or the Authorization header.
- This avoids deployment issues caused by cross-domain cookie behavior between Vercel and Railway.
- Signup now creates a valid logged-in session instead of redirecting without authentication.

### 3. Cart flow

- Cart icon is visible for all users, not only logged-in users.
- Add-to-cart now works from product overview cards and product detail pages.
- Add-to-cart prevents parent card/link navigation from stealing the click.
- Cart state is normalized and persisted safely in `localStorage`.
- Guest users can add items and are asked to sign in only when checking out.

### 4. Search flow

- Search bar is always visible.
- If no products are found, a clear empty state appears with a “Show all products” action.
- Search endpoint now uses `GET /products?search=term`.
- Backend search uses PostgreSQL full-text search plus `ILIKE` fallback, so partial/simple search terms work reliably.
- Debounce reduced from 2000ms to 400ms for better UX.

### 5. REST endpoint cleanup

The API now follows a clearer resource-based REST style:

| Old endpoint | Corrected REST endpoint | Meaning |
|---|---|---|
| `GET /api/user/current-user` | `GET /api/users/me` | Current authenticated user resource |
| `GET /api/user/fetchAllusers` | `GET /api/users` | Users collection, admin only |
| `POST /api/order/createOrder` | `POST /api/orders` | Create an order resource |
| `GET /api/order/getcurrentUserOrder` | `GET /api/orders/me` | Current user's order collection |
| `GET /api/order/getOrderById` | `GET /api/orders/:id` | Unique order resource |
| `GET /api/products/search?q=chair` | `GET /api/products?search=chair` | Filter products collection |

Backward-compatible aliases remain for the old routes, but the frontend now uses the RESTful endpoints.

### 6. REST principles applied

- **State:** resource state is represented in JSON responses, for example product state, user state, and order state.
- **Resource:** endpoints are nouns and collections: `/products`, `/users`, `/orders`.
- **Uniqueness:** individual resources use unique URIs like `/products/:id` and `/orders/:id`.
- **ABC of REST:**
  - **A — Addressability:** each resource has a stable URI.
  - **B — Behavior through HTTP methods:** `GET`, `POST`, `PUT`, `DELETE` are used for resource operations.
  - **C — Connectedness/clear resource flow:** user → products → cart → order follows a clear web flow.

### 7. Safer database migration

- Migration no longer drops tables on every deployment.
- Tables, indexes, triggers, and types are created safely if they do not exist.
- Existing production data is preserved.
- Demo products are inserted only if the products table is empty, so a fresh deployment is testable immediately.

## Important deployment variables

### Frontend on Vercel

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### Backend on Railway/Render

```env
NODE_ENV=production
PORT=5000
BASE_PATH=/api
FRONTEND_ORIGIN=https://your-frontend.vercel.app
DATABASE_URL=postgresql://...
JWT_SECRET=your_long_secret
JWT_EXPIRES_IN=1d
REDIS_URL=rediss://...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin123!
ADMIN_NAME=Admin
```

## Test checklist before resubmission

1. Open deployed frontend URL.
2. Confirm product list loads.
3. Search for `chair`, clear search, and confirm full product list returns.
4. Add product to cart from overview page.
5. Open product detail page and add product to cart.
6. Open cart as guest and confirm items remain visible.
7. Sign up or login.
8. Confirm navbar changes to authenticated state.
9. Checkout page opens from cart.
10. Confirm backend `/health` endpoint returns healthy.
11. Confirm frontend `NEXT_PUBLIC_API_URL` points to the deployed backend `/api` URL.
