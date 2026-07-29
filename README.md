# ShopNest — MERN Stack E-Commerce Platform

Full-stack e-commerce application built with the **MERN** stack (MongoDB, Express.js, React, Node.js). Designed as a production-style portfolio project covering authentication, catalog management, cart/checkout, order workflows, and an admin operations panel.

---

## Features

### Customer
- JWT-based register / login with protected routes
- Product catalog with search, category filters, sorting & pagination
- Product detail page with stock checks and reviews
- Persistent cart (localStorage) with live price summary
- Checkout with shipping address & payment method (COD / UPI / Card)
- Order history & order detail views
- Wishlist support
- Responsive UI for desktop and mobile

### Admin
- Dashboard with revenue, orders, products & customer stats
- Product CRUD (create, update, soft-delete)
- Order status management (Pending → Processing → Shipped → Delivered / Cancelled)
- Role-based access control (`user` | `admin`)

### Backend quality
- Layered architecture: routes → controllers → models
- Centralized error handling & input validation (`express-validator`)
- Password hashing with bcrypt, JWT auth middleware
- Stock decrement on order, restore on cancel
- Seed script with demo catalog & accounts

---

## Tech Stack

| Layer | Technology |
|--------|------------|
| Frontend | React 18, Vite, React Router, Axios, React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Tooling | Concurrently, Nodemon, dotenv |

---

## Project Structure

```text
mern-ecommerce/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Auth, products, orders
│   ├── middleware/      # Auth, validation, errors
│   ├── models/          # User, Product, Order
│   ├── routes/          # REST API routes
│   ├── seeders/         # Demo data seeder
│   ├── utils/           # Token + AppError helpers
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/         # Axios client + endpoints
│       ├── components/  # Layout, Navbar, cards, guards
│       ├── context/     # Auth + Cart providers
│       ├── pages/       # Storefront + admin screens
│       └── styles/
├── package.json         # Root scripts (dev / seed / build)
└── README.md
```

---

## Prerequisites

- Node.js **18+**
- npm **9+**
- MongoDB running locally (or a MongoDB Atlas connection string)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/mern-ecommerce.git
cd mern-ecommerce
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` if needed:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_ecommerce
JWT_SECRET=your_strong_secret_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 4. Seed the database

```bash
npm run seed
```

### 5. Run the app

```bash
npm run dev
```

| App | URL |
|-----|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| Health check | http://localhost:5000/api/health |

---

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@shopnest.com` | `admin123` |
| Customer | `user@shopnest.com` | `user123` |

---

## API Overview

### Auth — `/api/auth`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Create account |
| POST | `/login` | Public | Login & get JWT |
| GET | `/profile` | Private | Current user profile |
| PUT | `/profile` | Private | Update profile |
| POST | `/address` | Private | Add shipping address |
| PUT | `/wishlist/:productId` | Private | Toggle wishlist |

### Products — `/api/products`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | List (filter/sort/paginate) |
| GET | `/:id` | Public | Product detail |
| GET | `/categories/list` | Public | Categories |
| POST | `/` | Admin | Create product |
| PUT | `/:id` | Admin | Update product |
| DELETE | `/:id` | Admin | Soft-delete product |
| POST | `/:id/reviews` | Private | Add review |

### Orders — `/api/orders`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/` | Private | Place order |
| GET | `/my` | Private | My orders |
| GET | `/:id` | Private | Order detail |
| GET | `/admin/all` | Admin | All orders |
| GET | `/admin/stats` | Admin | Dashboard stats |
| PUT | `/:id/status` | Admin | Update status |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install root, backend & frontend deps |
| `npm run dev` | Run API + React concurrently |
| `npm run server` | Backend only (nodemon) |
| `npm run client` | Frontend only (Vite) |
| `npm run seed` | Seed MongoDB with demo data |
| `npm run build` | Production build of frontend |

---

## Architecture Notes

- **Auth flow:** Client stores JWT in `localStorage`; Axios interceptor attaches `Authorization: Bearer <token>` on each request.
- **Cart:** Client-side cart for UX speed; server validates stock & prices when creating an order.
- **Pricing:** Subtotal + 5% tax + shipping (free above ₹999, else ₹49).
- **Admin RBAC:** `protect` + `authorize('admin')` middleware gates admin routes on both API and UI.
- **Errors:** Operational errors via `AppError`; Mongoose / JWT errors normalized in a global handler.

---

## Future Improvements

- Stripe / Razorpay payment gateway integration
- Image upload to Cloudinary / S3
- Email notifications (order confirmation)
- Unit & integration tests (Jest / Vitest / Supertest)
- Docker Compose for one-command local setup
- Redis caching for product listings

---

## License

MIT — feel free to use this project for learning or as a portfolio base.

---

## Author

Built as a portfolio-ready MERN e-commerce application demonstrating end-to-end full-stack engineering — REST APIs, secure auth, state management, and admin workflows.
