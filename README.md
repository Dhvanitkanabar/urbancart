# UrbanCart

A full-stack e-commerce application built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, MongoDB/Mongoose, Auth.js, Zustand, React Hook Form, and Zod.

It pairs a clean teal-and-slate storefront with an admin operations dashboard.

## Features

- 20-product catalog with search, facets, price filters, sorting, pagination, and ISR-friendly pages.
- Product detail pages with gallery, variants, quantity selection, wishlist, and purchase-gated reviews.
- Guest cart persisted in `localStorage`; authenticated cart merged into MongoDB on login.
- COD checkout with shipping validation, atomic stock decrement, and automatic stock restoration on cancellation/return.
- Auth.js credentials + optional Google OAuth, JWT sessions, and role-based admin access.
- Customer order history, order timelines, cancellation, and 7-day return requests.
- Admin dashboard with revenue series, order stats, low-stock alerts, product CRUD, order transitions, users, and reviews.
- Server Actions for mutations and Route Handlers for external JSON APIs.
- Read-only catalog fallback from `data/product.json` when MongoDB is unavailable.

## Requirements

- Node.js 20.9+
- MongoDB 6+ (local or Atlas)

## Getting started

```bash
npm install
cp .env.example .env.local
```

Update `.env.local`, then seed MongoDB:

```bash
npm run seed
npm run dev
```

Open `http://localhost:3000`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@urbancart.shop` | `Admin@12345` |
| Customer | `customer@urbancart.shop` | `Customer@12345` |

Override these with `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_USER_EMAIL`, and `SEED_USER_PASSWORD` before seeding.

## Environment

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. |
| `AUTH_SECRET` | Long random Auth.js encryption secret. |
| `AUTH_TRUST_HOST` | Allows Auth.js to trust the deployment host. |
| `GOOGLE_CLIENT_ID` | Optional Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | Optional Google OAuth client secret. |
| `SEED_ADMIN_EMAIL` | Admin seed email. |
| `SEED_ADMIN_PASSWORD` | Admin seed password. |
| `SEED_USER_EMAIL` | Customer seed email. |
| `SEED_USER_PASSWORD` | Customer seed password. |
| `NEXT_PUBLIC_DEMO_MODE` | Optional flag for the read-only catalog fallback banner. |

Google callback URL:

```text
http://localhost:3000/api/auth/callback/google
```

## Scripts

```bash
npm run dev        # start development server
npm run build      # production build
npm run start      # start production server
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run typegen    # Next.js route types
npm run seed       # seed products and users
```

## Route map

### Storefront

- `/` — home
- `/products`, `/products/[slug]` — catalog and product detail
- `/categories`, `/categories/[...slug]` — category browsing
- `/cart`, `/checkout` — cart and COD checkout
- `/about`, `/contact`, `/terms`, `/access-denied` — support/content pages

### Auth and account

- `/login`, `/register`
- `/account`, `/orders`, `/orders/[id]`, `/orders/[id]/success`, `/wishlist`

### Admin command center

- `/admin` — dashboard
- `/admin/orders`, `/admin/orders/[id]`
- `/admin/products`, `/admin/products/new`, `/admin/products/[id]/edit`
- `/admin/users`, `/admin/reviews`

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET`, `POST` | `/api/auth/[...nextauth]` | Auth.js session/provider endpoints. |
| `GET` | `/api/products` | Product list with query filters. |
| `GET` | `/api/products/[id]` | Product detail. |
| `GET`, `POST` | `/api/products/[id]/reviews` | Product reviews. |
| `GET`, `PUT` | `/api/cart` | Authenticated server cart. |
| `GET`, `POST` | `/api/orders` | Customer/admin order lists. |
| `GET`, `PATCH` | `/api/orders/[id]` | Order detail/status update. |
| `GET` | `/api/admin/stats` | Admin dashboard stats. |

## Architecture

- `src/app` — App Router pages, layouts, loading/error states, and Route Handlers.
- `src/components` — shared UI, storefront, auth, account, and admin components.
- `src/lib/services` — database-backed product, cart, order, review, and stats logic.
- `src/actions` — Server Actions for form mutations.
- `src/models` — Mongoose schemas and models.
- `src/lib/stores` — Zustand cart/wishlist stores.
- `src/lib/validations` — Zod schemas shared by forms and server boundaries.
- `data/product.json` — seed catalog and read-only fallback.
- `scripts/seed.ts` — repeatable database seed.

## Business rules

- Prices are formatted as INR.
- Reports and date-range calculations use UTC.
- Customers can cancel `PENDING` or `CONFIRMED` orders with a reason.
- Customers can request a return within 7 days of `DELIVERED`.
- Admins control order progression through a centralized transition map in `src/lib/order-status.ts`.
- Cancellation and returns restore stock; delivered orders create revenue ledger entries.
- Reviews require a delivered order for that product.

## Verification

```bash
npm run typegen
npm run lint
npm run typecheck
npm run build
```

All four commands pass on a clean checkout after dependencies are installed.
