import { roundMoney } from '../../shared/utils/currency.js';
import * as discountsRepo from './discounts.repo.js';

export function computeDiscountAmount(discount, subtotal) {
  const sub = Number(subtotal || 0);
  if (!discount || sub <= 0) return 0;

  if (discount.discount_type === 'PERCENT') {
    return roundMoney(Math.min(sub, (sub * Number(discount.value)) / 100));
  }
  return roundMoney(Math.min(sub, Number(discount.value)));
}

export async function validatePromoCode({ code, subtotal = 0 }, repo = discountsRepo) {
  const cleanCode = String(code || '').trim().toUpperCase();
  const discount = await repo.findDiscountByCode(cleanCode);

  if (!discount || !discount.is_active) {
    const err = new Error('Promo code is invalid or inactive');
    err.status = 404;
    throw err;
  }

  if (discount.expires_at && new Date(discount.expires_at) < new Date()) {
    const err = new Error('Promo code has expired');
    err.status = 400;
    throw err;
  }

  if (Number(subtotal) < Number(discount.min_order_amount || 0)) {
    const err = new Error(`Minimum order amount of KSh ${discount.min_order_amount} required`);
    err.status = 400;
    throw err;
  }

  return {
    discount,
    discountAmount: computeDiscountAmount(discount, subtotal),
  };
}

export async function listAllDiscounts(repo = discountsRepo) {
  return repo.listDiscounts();
}

export async function addDiscount(payload, repo = discountsRepo) {
  return repo.createDiscount(payload);
}

export async function toggleDiscount(id, isActive, repo = discountsRepo) {
  const updated = await repo.setDiscountActive(id, Boolean(isActive));
  if (!updated) {
    const err = new Error('Discount not found');
    err.status = 404;
    throw err;
  }
  return updated;
}

export async function removeDiscount(id, repo = discountsRepo) {
  const deleted = await repo.deleteDiscountById(id);
  if (!deleted) {
    const err = new Error('Discount not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}
