import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

/**
 * Sends transactional emails for B2B bulk quotes and contract deals.
 * Falls back to a no-op log when SMTP credentials are not configured locally.
 */
export async function sendMail({ to, subject, text, html }) {
  if (!env.smtpHost || !env.smtpUser) {
    return { skipped: true, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpPort === 465,
    auth: {
      user: env.smtpUser,
      pass: env.smtpPass,
    },
  });

  return transporter.sendMail({
    from: `"LawaMedHub" <${env.smtpUser}>`,
    to,
    subject,
    text,
    html,
  });
}
