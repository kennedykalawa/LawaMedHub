# LawaMedHub System Design

## Architecture
- **Frontend**: React 18 + Vite (Vercel), vanilla CSS with brand tokens (`#22c55e`, `#0d9488`, `#1d4ed8`) and subtle glassmorphism.
- **Backend**: Node.js + Express ESM modular monolith (Render).
- **Database**: PostgreSQL (Render PostgreSQL / Neon / Supabase).
- **Media**: Stored in PostgreSQL `stored_images` (`BYTEA`) and served via `/api/images/:id` (no Cloudinary).
- **Order & Tracking Security**: Sequential `LMH-1001` codes paired with unguessable `tracking_token`s and phone-last-4 verification; `localStorage` stores only non-sensitive `{ orderNumber, trackingToken }` shortcuts.
- **Messaging**: Direct `wa.me` WhatsApp order handoff to seller + email notifications for B2B bulk quotes (`LMH-Qxxxx`) and support tickets.
- **Invoicing**: Admin-triggered `#payload=` auto-prefill to `Invoice-Receipt-Generator` using `LMH-xxxx` numbering and transparent logo (`object-fit: contain`).
