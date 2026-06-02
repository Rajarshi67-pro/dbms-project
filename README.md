# 🏭 InvenTrack Pro — Enterprise Inventory Management System

<div align="center">

![Oracle APEX](https://img.shields.io/badge/Oracle_APEX-22.1+-red?style=for-the-badge&logo=oracle&logoColor=white)
![PL/SQL](https://img.shields.io/badge/PL%2FSQL-Oracle_19c-red?style=for-the-badge&logo=oracle)
![Python](https://img.shields.io/badge/Python-FastAPI-3776AB?style=for-the-badge&logo=python&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Live-success?style=for-the-badge&logo=github)

**Enterprise-grade, AI-powered inventory management built on Oracle APEX + PL/SQL**

[🌐 Live Website](https://your-username.github.io/dbms-project/) · [📊 Dashboard Demo](https://your-username.github.io/dbms-project/dashboard.html) · [🗄️ Schema Browser](https://your-username.github.io/dbms-project/schema.html) · [⚙️ Install Guide](https://your-username.github.io/dbms-project/installation.html)

</div>

---

## 📋 Overview

**InvenTrack Pro** is a production-ready Enterprise Inventory Management System developed as a DBMS project using Oracle APEX with Oracle Database. It features AI-powered demand forecasting via a Python FastAPI microservice and covers the complete supply chain from procurement to sales.

### ✨ Key Features

| Module | Description |
|--------|-------------|
| 📦 **Product Management** | SKU/barcode tracking, QR codes, categories, images |
| 🏭 **Warehouse Management** | Multi-warehouse, racks, bins, zones, transfers |
| 🤝 **Supplier Management** | Ratings, performance, contracts, approval workflow |
| 📋 **Purchase Orders** | Draft → Pending → Approved → Delivered workflow |
| 🛒 **Sales & Orders** | Customer orders, invoicing, shipment tracking, returns |
| ⚠️ **Alert System** | Low stock, overstock, expiry, delayed shipment alerts |
| 🤖 **AI Forecasting** | XGBoost + ARIMA + Prophet demand prediction |
| 📈 **Analytics** | Interactive reports, PDF/Excel/CSV export |

---

## 🏗️ Tech Stack

### Application Layer
- **Oracle APEX** 22.1+ — UI framework with Universal Theme
- **Oracle REST Data Services (ORDS)** — REST API layer
- **Dynamic Actions** — Client-side event handling
- **Interactive Reports & Grids** — Data visualization

### Database Layer
- **Oracle Database** 19c+
- **PL/SQL** — Stored procedures, triggers, functions, packages
- **Views & Materialized Views** — Reporting layer
- **23 Tables + 3 Triggers + 3 Views + 9 Sequences**

### Forecasting Module
- **Python FastAPI** — REST microservice
- **XGBoost** — Primary forecasting model
- **Prophet** — Seasonal trend forecasting
- **ARIMA** — Time-series analysis
- **Pandas + Scikit-Learn** — Data processing

---

## 🗄️ Database Schema

```
23 Tables | 9 Sequences | 3 Triggers | 3 Views | 15 Foreign Keys
```

### Table Dependency Order
```
PRODUCT_CATEGORIES ─┐
WAREHOUSES          ├──→ PRODUCTS ──→ STOCK_MOVEMENTS ──→ INVENTORY_ALERTS
USERS               │              ──→ ORDER_ITEMS
SUPPLIERS           ├──→ PURCHASE_ORDERS ──→ PURCHASE_ORDER_ITEMS
                    └──→ ORDERS ──→ ORDER_ITEMS ──→ SHIPMENTS
                                 ──→ AUDIT_LOGS
                                 ──→ DEMAND_FORECASTS
```

### Key Database Objects

| Object | Name | Purpose |
|--------|------|---------|
| Trigger | `TRG_STOCK_UPDATE` | Auto-updates `PRODUCTS.STOCK_QTY` on stock movement |
| Trigger | `TRG_LOW_STOCK` | Auto-inserts alert when stock < reorder level |
| Trigger | `TRG_AUDIT_PRODUCTS` | Logs all product changes to AUDIT_LOGS |
| View | `INVENTORY_SUMMARY` | Products + warehouse + category joined view |
| View | `SUPPLIER_PERFORMANCE_VIEW` | Supplier delivery rate analytics |
| View | `SALES_ANALYTICS_VIEW` | Monthly revenue and order metrics |

---

## 🚀 Quick Start

### Prerequisites
- Oracle Database 19c+
- Oracle APEX 22.1+
- Oracle REST Data Services (ORDS)
- Python 3.9+ (for forecasting service)

### Installation Steps

```bash
# 1. Clone this repository
git clone https://github.com/your-username/dbms-project.git
cd dbms-project

# 2. Connect to Oracle Database
sqlplus username/password@localhost:1521/ORCL

# 3. Run schema scripts IN ORDER
@sql/createSequences.sql
@sql/createProductCategoriesTable.sql
@sql/createWarehouseTable.sql
@sql/createUsersTable.sql
@sql/createSuppliersTable.sql
@sql/createProductsTable.sql
@sql/createPurchaseOrdersTable.sql
@sql/createCusOrders.sql
@sql/createPro_SupTable.sql
@sql/createPurOrderItems.sql
@sql/createOrderItems.sql
@sql/createShipments.sql
@sql/createStockMovements.sql
@sql/createAuditLog.sql
@sql/createInvAlerts.sql
@sql/createDemandForTable.sql
@sql/createMissingAlertSeq.sql
@sql/createStockUpdateTrigger.sql
@sql/createLowStockAlertTrigger.sql
@sql/viewInventoryDashboard.sql
@sql/SampleAdminUser.sql

# OR use the master consolidated script:
@sql/schema.sql
@sql/sample_data.sql

# 4. Start Python Forecasting Service
cd forecasting-service
pip install fastapi uvicorn pandas scikit-learn xgboost prophet
uvicorn main:app --host 0.0.0.0 --port 8000
```

See [⚙️ Full Installation Guide](installation.html) for Oracle APEX import steps.

---

## 📁 Project Structure

```
dbms-project/
├── index.html              # Landing page
├── dashboard.html          # Interactive admin dashboard
├── modules.html            # Module showcase
├── schema.html             # Database schema browser
├── er-diagram.html         # ER diagram (interactive SVG)
├── sql-scripts.html        # SQL script browser
├── api-docs.html           # REST API documentation
├── forecasting.html        # AI forecasting module
├── installation.html       # Step-by-step install guide
├── css/
│   ├── main.css            # Global design system
│   └── dashboard.css       # Dashboard layout styles
├── js/
│   ├── main.js             # Core JS (animations, navbar)
│   ├── dashboard.js        # Chart.js charts + role switcher
│   └── schema-browser.js   # Schema browser + SQL highlighter
├── sql/
│   ├── schema.sql          # ★ Master consolidated script
│   ├── sample_data.sql     # Sample data inserts
│   ├── createSequences.sql
│   ├── createUsersTable.sql
│   ├── createProductsTable.sql
│   ├── createWarehouseTable.sql
│   ├── createSuppliersTable.sql
│   ├── ... (44 SQL files total)
│   └── viewInventoryDashboard.sql
└── docs/
    └── installation_guide.md
```

---

## 👥 User Roles (RBAC)

| Role | Access Level |
|------|-------------|
| **Administrator** | Full system access — all modules, user management, audit logs |
| **Warehouse Manager** | Warehouse ops, stock movements, transfers, alerts |
| **Supplier** | View own POs, submit invoices, track deliveries |
| **Inventory Executive** | Stock in/out, adjustments, alerts, basic reports |
| **Customer** | Place orders, view own order history, track shipments |

---

## 📊 Oracle APEX Pages (35 pages)

Authentication • Admin Dashboard • User Management • Role Management • Product Dashboard • Product Reports • Categories • Warehouse Dashboard • Rack & Bin Management • Stock In • Stock Out • Adjustments • Inventory Alerts • Supplier Dashboard • Supplier Ratings • Purchase Orders • PO Approval • Goods Receiving • Customer Orders • Order Details • Shipments • Tracking • Returns • Demand Forecast • Forecast Reports • Sales Reports • Inventory Reports • Supplier Reports • Warehouse Reports • Purchase Reports • Analytics Dashboard • Audit Logs • System Config • Profile

---

## 🤖 AI Forecasting

The Python FastAPI microservice provides demand forecasting via:

```
POST /forecast
{
  "product_id": 1,
  "months_ahead": 6,
  "model": "xgboost"
}
```

Results are stored in `DEMAND_FORECASTS` table and displayed in Oracle APEX dashboards.

---

## 📄 SQL Script Reference

### Creation Order (CRITICAL)
1. `createMissingAlertSeq.sql` → Sequences
2. `createSequences.sql` → All sequences
3. Base tables (no FK): categories, warehouses, users, suppliers
4. Dependent tables (with FK): products, purchase orders, orders...
5. Triggers: stock update, low stock alert
6. Views: inventory summary, supplier performance, sales analytics

---

## 🌐 GitHub Pages Deployment

This project is hosted on GitHub Pages. To deploy your own:

```bash
# Push to GitHub
git add .
git commit -m "Initial commit: InvenTrack Pro"
git push origin main

# Enable GitHub Pages:
# Settings > Pages > Source: main branch / root folder
# Your site: https://your-username.github.io/dbms-project/
```

---

## 📜 License

This project is developed as an academic DBMS project. All Oracle APEX and SQL code is original work.

---

<div align="center">
Made with ❤️ | Oracle APEX + PL/SQL + Python FastAPI | DBMS Project 2025
</div>
