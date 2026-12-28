import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/lawamedhub',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  sellerWhatsappPhone: process.env.SELLER_WHATSAPP_PHONE || '',
  invoiceGeneratorUrl:
    process.env.INVOICE_GENERATOR_URL || 'https://invoice-receipt-generator-taupe.vercel.app',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  sellerEmail: process.env.SELLER_EMAIL || 'lawamedhub@gmail.com',
};
