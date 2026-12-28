# Deployment Guide

## Backend (Render)
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `PORT`, `DATABASE_URL`, `JWT_SECRET`, `CLIENT_ORIGIN`, `SELLER_WHATSAPP_PHONE`, `INVOICE_GENERATOR_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

## Frontend (Vercel)
- Root directory: `client`
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: `VITE_API_BASE_URL`
