# Deployment Guide

## 1. PostgreSQL + Backend (Render)
1. Push `LawaMedHub` to GitHub and create a Blueprint from `render.yaml` (or create a Web Service with root `server`).
2. Run `server/database/schema.sql` against your Render PostgreSQL database:
   ```bash
   psql "$DATABASE_URL" -f server/database/schema.sql
   ```
3. Seed the initial admin account:
   ```bash
   ADMIN_USERNAME=admin ADMIN_PASSWORD=StrongPassword123 npm --prefix server run seed:admin
   ```
4. Set environment variables on Render:
   - `CLIENT_ORIGIN` = your Vercel URL (e.g. `https://lawamedhub.vercel.app`)
   - `SELLER_WHATSAPP_PHONE` = seller WhatsApp number with country code (e.g. `254700000000`)
   - `INVOICE_GENERATOR_URL` = `https://invoice-receipt-generator-taupe.vercel.app`
   - Optional SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SELLER_EMAIL`) for bulk RFQ & ticket emails.

## 2. Frontend (Vercel)
1. Import `LawaMedHub` on Vercel with Root Directory set to `client`.
2. Set `VITE_API_BASE_URL` to your Render backend URL (e.g. `https://lawamedhub-server.onrender.com`).
3. Deploy — `client/vercel.json` handles SPA rewrites automatically.
