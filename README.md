# Web Builder Platform

Nền tảng thiết kế & xuất bản website kéo-thả (Visual Web Builder Studio & Multi-tenant Publishing) xây dựng với **React (Vite + Zustand + Immer)**, **Node.js (Express + Prisma ORM)** và **MySQL 8**.

## Cấu trúc dự án

- `docker-compose.yml` — Điều phối 3 container chính: `mysql`, `backend`, `frontend`
- `docker/` — Script khởi tạo MySQL (`init.sql`) và cấu hình Nginx Reverse Proxy (`default.conf`)
- `backend/` — REST API Server (Node.js + Express + Prisma + MySQL)
- `frontend/` — React Dashboard, Visual Web Builder Studio, Component Registry & Node Renderer

## Khởi chạy nhanh bằng Docker

```bash
cp .env.example .env
docker compose up --build
```

- **Frontend Studio**: http://localhost:5173
- **Backend API**: http://localhost:4000/api/health
- **MySQL 8.0 (Host Port)**: `localhost:3307` (Container internal: `mysql_db:3306`, DB: `webbuilder_db`)

## Phát triển Local (không qua Docker cho code)

1. Khởi chạy riêng MySQL qua Docker:
   ```bash
   docker compose up -d mysql
   ```
2. Chạy Backend:
   ```bash
   cd backend
   npm install
   npx prisma generate
   npm run dev
   ```
3. Chạy Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
