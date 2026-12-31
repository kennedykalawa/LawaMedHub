# LawaMedHub

**Better Supplies. Better Care.**

LawaMedHub is a medical equipment and consumables supply platform built as a Feature-Based Modular Monolith using **React (Vite)** on Vercel, **Node.js + Express (ESM)** on Render, and **PostgreSQL**.

## Core Features
- **Public Storefront**: Landing, About, Contacts, Shop (category, search, price, certification filters, sorting, and side-by-side comparison), Product Spec Modal, and Cart Drawer with live bulk-tier & promo discounts
- **Direct WhatsApp Ordering**: `LMH-xxxx` orders open pre-filled WhatsApp chats directly with the seller
- **Interactive Order Tracking**: Token- and phone-verified tracking timeline with customer **"Confirm Goods Received"** and post-receipt **Verified Buyer Reviews**
- **B2B Bulk Quotes & Support**: Email-integrated Bulk RFQ workflow (`LMH-Qxxxx`) and Customer Support ticketing
- **Seller & Admin Portal**: Equipment/image/PDF upload (stored in PostgreSQL `BYTEA`), low-stock alerts, sales reports with CSV export, category/discount/review/team/quote/support management, and 1-click **Generate Invoice/Receipt** wired to `Invoice-Receipt-Generator`

## Local Development
```bash
# Backend (Express + PostgreSQL)
cd server && npm install
psql "$DATABASE_URL" -f database/schema.sql
npm run seed:admin
npm run seed:sample
npm run dev

# Frontend (React + Vite)
cd client && npm install
npm run dev
```

## Verification
```bash
npm --prefix server test
npm --prefix client test
npm --prefix client run build
```
