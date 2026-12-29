import { env } from '../../shared/config/env.js';
import * as adminRepo from './orders.admin.repo.js';
import { buildInvoiceGeneratorPayload } from './orders.invoice.js';
import * as invoiceRepo from './orders.invoice.repo.js';
import * as ordersRepo from './orders.repo.js';
import * as trackingRepo from './orders.tracking.repo.js';

export async function generateInvoicePayloadForAdmin(orderId, { logoDataUrl = '', docType = 'Invoice' } = {}, deps = {}) {
  const aRepo = deps.adminRepo || adminRepo;
  const oRepo = deps.ordersRepo || ordersRepo;
  const iRepo = deps.invoiceRepo || invoiceRepo;
  const tRepo = deps.trackingRepo || trackingRepo;

  const order = await aRepo.findOrderById(orderId);
  if (!order) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }

  const items = await oRepo.findOrderItems(order.id);
  const updated = await iRepo.markInvoiceGenerated(order.id);
  await tRepo.insertTrackingEvent({
    orderId: order.id,
    status: updated?.status || 'invoiced',
    location: 'LawaMedHub Billing Desk',
    note: `Invoice ${order.order_number} prepared`,
  });

  const payload = buildInvoiceGeneratorPayload({
    order,
    items,
    logoDataUrl,
    docType,
    sellerInfo: {
      bizPhone: env.sellerWhatsappPhone ? `+${env.sellerWhatsappPhone}` : '+254 700 000 000',
      bizEmail: env.sellerEmail,
    },
  });

  return {
    order: updated || order,
    invoiceGeneratorUrl: env.invoiceGeneratorUrl,
    payload,
  };
}
