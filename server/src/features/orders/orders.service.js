import { env } from '../../shared/config/env.js';
import { generateTrackingToken } from '../../shared/utils/code-generator.js';
import { roundMoney } from '../../shared/utils/currency.js';
import { buildSellerWhatsappUrl } from '../../shared/utils/whatsapp.js';
import * as discountsService from '../discounts/discounts.service.js';
import { calculateLineTotal } from '../products/products.pricing.js';
import * as productsRepo from '../products/products.repo.js';
import { calculateDeliveryFee } from './orders.delivery.js';
import * as ordersRepo from './orders.repo.js';
import * as trackingRepo from './orders.tracking.repo.js';

/**
 * Places a new LMH order, resolves bulk/sale pricing, applies valid promo codes,
 * records initial tracking history, and builds the direct WhatsApp seller URL.
 */
export async function placeOrder(payload, deps = {}) {
  const pRepo = deps.productsRepo || productsRepo;
  const oRepo = deps.ordersRepo || ordersRepo;
  const tRepo = deps.trackingRepo || trackingRepo;
  const dService = deps.discountsService || discountsService;

  const resolvedItems = [];
  let subtotal = 0;

  for (const item of payload.items) {
    const product = await pRepo.findProductById(item.productId);
    if (!product || !product.is_active) {
      const err = new Error(`Product #${item.productId} is unavailable`);
      err.status = 404;
      throw err;
    }

    const { unitPrice, lineTotal } = calculateLineTotal({
      price: product.price,
      discountPrice: product.discount_price,
      bulkTiers: product.bulk_tiers || [],
      quantity: item.quantity,
    });

    subtotal = roundMoney(subtotal + lineTotal);
    resolvedItems.push({
      productId: product.id,
      productName: product.name,
      quantity: item.quantity,
      unitPrice,
      lineTotal,
    });
  }

  let discountAmount = 0;
  let appliedCode = null;
  if (payload.discountCode) {
    const promo = await dService.validatePromoCode({ code: payload.discountCode, subtotal });
    discountAmount = promo.discountAmount;
    appliedCode = promo.discount.code;
  }

  const deliveryFee = calculateDeliveryFee(payload.deliveryMethod, subtotal);
  const totalAmount = roundMoney(Math.max(0, subtotal - discountAmount) + deliveryFee);
  const orderNumber = await oRepo.getNextOrderNumber();
  const trackingToken = generateTrackingToken();

  const order = await oRepo.insertOrder({
    ...payload,
    orderNumber,
    trackingToken,
    subtotal,
    discountCode: appliedCode,
    discountAmount,
    deliveryFee,
    totalAmount,
  });

  const savedItems = await oRepo.insertOrderItems(order.id, resolvedItems);
  await tRepo.insertTrackingEvent({
    orderId: order.id,
    status: 'pending',
    location: 'LawaMedHub Order Desk',
    note: 'Order placed and queued for WhatsApp confirmation',
  });

  const trackingUrl = `${env.clientOrigin}/?track=${encodeURIComponent(orderNumber)}&token=${encodeURIComponent(trackingToken)}`;
  const whatsappUrl = buildSellerWhatsappUrl({
    sellerPhone: env.sellerWhatsappPhone,
    orderNumber,
    trackingUrl,
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    organizationName: payload.organizationName,
    deliveryMethod: payload.deliveryMethod,
    deliveryAddress: payload.deliveryAddress,
    deliveryNotes: payload.deliveryNotes,
    items: savedItems.map((it) => ({
      productName: it.product_name,
      quantity: it.quantity,
      unitPrice: it.unit_price,
      lineTotal: it.line_total,
    })),
    discountAmount,
    deliveryFee,
    totalAmount,
  });

  return {
    order,
    items: savedItems,
    trackingUrl,
    whatsappUrl,
  };
}
