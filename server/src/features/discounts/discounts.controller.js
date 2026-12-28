import * as discountsService from './discounts.service.js';
import { validateDiscountPayload } from './discounts.validation.js';

export async function validateCode(req, res, next) {
  try {
    const result = await discountsService.validatePromoCode({
      code: req.body?.code,
      subtotal: req.body?.subtotal,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function list(_req, res, next) {
  try {
    const discounts = await discountsService.listAllDiscounts();
    res.json({ discounts });
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const payload = validateDiscountPayload(req.body);
    const discount = await discountsService.addDiscount(payload);
    res.status(201).json({ discount });
  } catch (err) {
    next(err);
  }
}

export async function toggle(req, res, next) {
  try {
    const discount = await discountsService.toggleDiscount(req.params.id, req.body?.isActive);
    res.json({ discount });
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const result = await discountsService.removeDiscount(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
