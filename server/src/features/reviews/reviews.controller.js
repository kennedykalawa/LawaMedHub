import * as reviewsService from './reviews.service.js';
import { validateReviewPayload } from './reviews.validation.js';

export async function listForProduct(req, res, next) {
  try {
    const reviews = await reviewsService.getProductReviews(req.params.productId);
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const payload = validateReviewPayload(req.body);
    const review = await reviewsService.submitReview(payload);
    res.status(201).json({ review });
  } catch (err) {
    next(err);
  }
}

export async function listAdmin(_req, res, next) {
  try {
    const reviews = await reviewsService.listAdminReviews();
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
}

export async function moderate(req, res, next) {
  try {
    const review = await reviewsService.moderateReview(req.params.id, req.body?.isVisible);
    res.json({ review });
  } catch (err) {
    next(err);
  }
}
