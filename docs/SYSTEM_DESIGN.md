# LawaMedHub System Design

## Architecture
- **Frontend**: React 18 + Vite (Vercel), vanilla CSS with brand tokens and subtle glassmorphism.
- **Backend**: Node.js + Express ESM modular monolith (Render).
- **Database**: PostgreSQL (Render PostgreSQL / Neon / Supabase).
- **Media**: Stored in PostgreSQL `stored_images` (`BYTEA`) and served via `/api/images/:id` (no Cloudinary).
- **Messaging**: Direct `wa.me` WhatsApp order handoff to seller + email notifications for B2B bulk quotes.
- **Invoicing**: Admin-triggered payload export/prefill to `Invoice-Receipt-Generator` using `LMH-xxxx` numbering and transparent logo.
