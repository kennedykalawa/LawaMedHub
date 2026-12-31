# LawaMedHub API Reference

## Public Endpoints
- `GET /api/health` — Server & PostgreSQL health
- `GET /api/categories` — List medical supply categories
- `GET /api/products` — Catalog with `?category=&search=&minPrice=&maxPrice=&certification=&sort=`
- `GET /api/products/:slug` — Product details + bulk tiers
- `GET /api/images/:id` — Serve DB-backed product images & PDF spec sheets
- `GET /api/reviews/product/:productId` — Visible reviews for a product
- `POST /api/reviews` — Submit review (auto-marks `is_verified_buyer` if `LMH-xxxx` delivered/received)
- `POST /api/discounts/validate` — Validate promo code against subtotal
- `POST /api/orders` — Place order (`LMH-1001`), generate `tracking_token`, return WhatsApp URL
- `GET /api/orders/track/:orderNumber` — Track via `?token=` or `?phoneLast4=`
- `POST /api/orders/:orderNumber/receive` — Customer confirms goods received
- `POST /api/quotes` — Submit B2B bulk RFQ (`LMH-Q1001`) + email notification
- `POST /api/support` — Open customer support ticket
- `POST /api/visitors` — Record storefront analytics event

## Protected Admin Endpoints (`Authorization: Bearer <JWT>`)
- `POST /api/auth/login`, `GET /api/auth/me`, `GET/POST/PATCH /api/auth/team`
- `POST/DELETE /api/images`
- `POST/PUT/DELETE /api/products`, `GET /api/products/admin/low-stock`, `POST/DELETE /api/categories`
- `GET/POST/PATCH/DELETE /api/discounts`
- `GET /api/orders/admin`, `GET /api/orders/admin/:id`, `PATCH /api/orders/admin/:id/status`
- `POST /api/orders/admin/:id/invoice` — Generate `Invoice-Receipt-Generator` payload
- `PATCH /api/orders/admin/:id/trash|restore`, `DELETE /api/orders/admin/:id/purge`
- `GET/PATCH /api/quotes/admin`, `GET/PATCH /api/support/admin`, `GET/PATCH /api/reviews/admin`
- `GET /api/audit`, `GET /api/visitors`
