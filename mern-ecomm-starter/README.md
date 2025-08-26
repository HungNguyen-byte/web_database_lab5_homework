# MERN E-commerce Platform — Homework 5 Starter

This starter kit implements a **simple MERN stack e‑commerce** with:
- Product/Category models (with **variants** for size/color + inventory)
- Product catalog API (**search, filter, pagination**)
- Shopping cart API (per-user via mock header session)
- **Order processing** with status tracking and basic inventory decrement
- Minimal **React** frontend (listing, detail, cart, checkout, my orders)
- Minimal **Admin** (create product, list/update orders)

## 1) Quick Start

### Backend
```bash
cd server
cp .env.example .env         # edit MONGODB_URI if needed
npm i
npm run seed                 # seed sample data
npm run dev
# Server: http://localhost:5000
```

**Headers for mock auth** (until you add real auth):
- `x-user-id`: put a Mongo ObjectId of a User document. After `npm run seed` you can create one in Mongo or reuse any existing id. For demo, the client uses a placeholder id in localStorage.
- `x-admin: true` to use admin endpoints.

### Frontend
```bash
cd client
npm i
echo "VITE_API_BASE=http://localhost:5000" > .env
npm run dev
# App: http://localhost:5173
```

## 2) API Overview

- `GET /api/products?search=&category=&size=&color=&minPrice=&maxPrice=&page=&limit=`
- `GET /api/products/:id`
- `POST /api/products` (admin) — body includes `title`, `description`, `variants: [{sku,size,color,price,stock}]`
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `GET /api/products/category/all/list`

- `GET /api/cart` (requires `x-user-id`)
- `POST /api/cart/add` — `{ productId, variantSku, qty }`
- `PUT /api/cart/item` — `{ variantSku, qty }`
- `DELETE /api/cart/item/:sku`
- `DELETE /api/cart/clear`

- `POST /api/orders/checkout` — `{ shipTo }`
- `GET /api/orders/my`
- `GET /api/orders` (admin)
- `PUT /api/orders/:id/status` (admin) — `{ status: "paid"|"shipped"|"delivered"|"cancelled" }`

## 3) What to Add Next (Ideas)
- Proper authentication (JWT) and real user registration/login.
- Image upload for product variants.
- Address book UI and payment gateway integration.
- More filters (sorting, price ranges UI), wishlist, reviews.
- Better UI styling (Tailwind / shadcn).
- Robust validation and error handling.
```)
