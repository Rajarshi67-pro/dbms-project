# InvenTrack Pro — Enterprise Inventory & Supply Chain Management System

[![CI/CD](https://github.com/Rajarshi67-pro/dbms-project/actions/workflows/ci.yml/badge.svg)](https://github.com/Rajarshi67-pro/dbms-project/actions)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js)
![Oracle](https://img.shields.io/badge/Oracle-Database-F80000?logo=oracle)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

A production-ready, full-stack **Inventory & Supply Chain Management System** built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and Oracle Database.

---

## ✨ Features

### Core Modules
| Module | Description |
|--------|-------------|
| 🏭 **Warehouse Management** | Multi-warehouse, capacity tracking, utilization monitoring |
| 📦 **Product Catalog** | Full CRUD, categories, SKUs, barcodes, QR codes |
| 📊 **Inventory Management** | Stock In/Out/Transfer/Adjustment with real-time tracking |
| 🏪 **Supplier Management** | Profiles, ratings, performance analytics, contracts |
| 🛒 **Purchase Orders** | Full workflow: Draft → Approved → Ordered → Delivered |
| 🚢 **Shipment Tracking** | Dispatch tracking, delivery status updates |
| 🤖 **AI Forecasting** | XGBoost/ARIMA/Prophet demand prediction |
| 📈 **Analytics & Reports** | PDF/Excel/CSV exports, interactive charts |
| 🔔 **Notifications** | Real-time low stock, order, shipment alerts |
| 👥 **User Management** | RBAC with Admin and Manager roles |
| 📋 **Audit Logs** | Complete action trail for compliance |

### Security
- JWT Authentication + Refresh Token Rotation
- Role-Based Access Control (RBAC)
- Helmet.js security headers
- Rate Limiting (100 req/15min)
- bcrypt password hashing (12 rounds)
- Input validation + SQL injection protection

---

## 🚀 Quick Start (Mock Server — No Oracle Required)

```bash
git clone https://github.com/Rajarshi67-pro/dbms-project.git
cd "DBMS PROJECT/inventrack-app"

# 1. Start mock API server
cd mock-server && npm install && node server.js &

# 2. Start frontend
cd ../frontend && npm install && npm run dev
```

Open **http://localhost:3000**

**Demo Credentials:**
| Role | Email | Password |
|------|-------|----------|
| Administrator | admin@inventrack.com | Admin@123 |
| Manager | manager@inventrack.com | Manager@123 |

---

## 🔧 Environment Variables

### Frontend (`inventrack-app/frontend/.env`)
```env
VITE_API_URL=http://localhost:5001/api/v1
```

### Backend (`inventrack-app/backend/.env`)
```env
PORT=5000
NODE_ENV=development

# Oracle Database
DB_HOST=localhost
DB_PORT=1521
DB_USER=inventrack
DB_PASSWORD=InvenTrack@2025
DB_SID=ORCL

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=your-app-password

# Oracle Analytics (optional)
ORACLE_ANALYTICS_URL=https://your-oac-instance.analytics.ocp.oraclecloud.com
ORACLE_CLIENT_ID=your-client-id
ORACLE_CLIENT_SECRET=your-client-secret
```

---

## 🏗️ Project Structure

```
DBMS PROJECT/
├── inventrack-app/
│   ├── frontend/                # React 19 + TypeScript + Vite
│   │   ├── src/
│   │   │   ├── api/             # Axios API layer
│   │   │   ├── components/      # Reusable components
│   │   │   │   └── layout/      # Sidebar, Topbar, AppLayout
│   │   │   ├── pages/           # 15 application pages
│   │   │   ├── store/           # Zustand state management
│   │   │   ├── hooks/           # React Query custom hooks
│   │   │   └── types/           # TypeScript interfaces
│   │   ├── tailwind.config.js   # Custom design tokens + dark mode
│   │   └── package.json
│   ├── backend/                 # Node.js + Express + TypeScript
│   │   ├── src/
│   │   │   ├── controllers/     # 10 route controllers
│   │   │   ├── services/        # Business logic
│   │   │   ├── entities/        # TypeORM Oracle entities
│   │   │   ├── middleware/      # Auth, RBAC, validation
│   │   │   └── routes/          # Express routes
│   │   └── package.json
│   ├── mock-server/             # In-memory API (no Oracle needed)
│   │   └── server.js            # 44 REST endpoints
│   ├── database/
│   │   └── schema.sql           # Full Oracle schema
│   ├── nginx/
│   │   └── nginx.conf           # Reverse proxy config
│   └── docker-compose.yml       # Full stack orchestration
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI/CD
└── README.md
```

---

## 🐳 Docker Deployment

```bash
cd "DBMS PROJECT/inventrack-app"
cp backend/.env.example backend/.env
# Edit backend/.env with your Oracle DB credentials

docker-compose up -d
```

Services:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Mock Server: http://localhost:5001
- Nginx Proxy: http://localhost:80

---

## 📡 API Reference

Base URL: `http://localhost:5001/api/v1` (mock) or `http://localhost:5000/api/v1` (production)

All responses follow:
```json
{
  "success": true,
  "message": "...",
  "data": {},
  "timestamp": "2025-06-02T..."
}
```

### Authentication
```
POST /auth/login         — Login with email/password
POST /auth/logout        — Invalidate tokens
POST /auth/refresh       — Refresh access token
GET  /auth/me            — Get current user
PUT  /auth/me            — Update profile
POST /auth/register      — Create user [ADMIN]
```

### Core Resources
```
GET/POST   /warehouses
GET/PUT/DELETE /warehouses/:id

GET/POST   /products
GET/PUT/DELETE /products/:id
GET        /products/barcode?barcode=
GET        /products/low-stock

POST       /inventory/stock-in
POST       /inventory/stock-out
POST       /inventory/transfer
POST       /inventory/adjustment
GET        /inventory/movements

GET/POST   /suppliers
GET/PUT/DELETE /suppliers/:id
GET        /suppliers/:id/performance

GET/POST   /purchase-orders
GET        /purchase-orders/:id
PATCH      /purchase-orders/:id/status

POST       /forecasting/forecast
GET        /forecasting/oracle-analytics

POST       /reports/generate

GET/PATCH/DELETE /notifications
PATCH      /notifications/read-all

GET/PUT    /users              [ADMIN]
PATCH      /users/:id/toggle-active [ADMIN]

GET        /dashboard/stats
GET        /dashboard/inventory-trends
GET        /dashboard/supplier-performance
GET        /dashboard/warehouse-utilization
GET        /dashboard/audit-logs           [ADMIN]
```

---

## 🗃️ Database Schema

The Oracle database includes 12 tables:
- USERS, WAREHOUSES, PRODUCTS, SUPPLIERS
- PURCHASE_ORDERS, PURCHASE_ORDER_ITEMS
- STOCK_MOVEMENTS, INVENTORY_ALERTS
- NOTIFICATIONS, AUDIT_LOGS
- FORECASTING_DATA, SHIPMENTS

Run: `sqlplus user/pass@ORCL @database/schema.sql`

---

## 📱 UI Features

- 🌑 **Dark Mode** (default) / ☀️ Light Mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Framer Motion page transitions and micro-animations
- 🦴 Skeleton loading states everywhere
- 🔔 Real-time toast notifications (Sonner)
- 📊 Interactive Recharts (dark/light theme aware)
- 🔍 Global search in all tables
- 📄 Paginated data with sorting

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS (dark mode via CSS vars) |
| Animations | Framer Motion |
| State Management | Zustand |
| Server State | TanStack React Query v5 |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| HTTP Client | Axios |
| Icons | Lucide React |
| Toasts | Sonner |
| Backend | Node.js + Express |
| Database | Oracle Database 19c+ |
| ORM | TypeORM |
| Auth | JWT + Refresh Tokens |
| Deployment | Docker + Nginx |
| CI/CD | GitHub Actions |

---

## 📄 License

MIT License — Free to use for academic and commercial purposes.

---

Made with ❤️ for DBMS Project | Oracle APEX Enterprise IMS
