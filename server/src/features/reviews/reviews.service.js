import * as reviewsRepo from './reviews.repo.js';

export async function getProductReviews(productId, repo = reviewsRepo) {
  return repo.listVisibleReviewsByProduct(productId);
}

export async function submitReview({ productId, reviewerName, rating, comment, orderNumber }, repo = reviewsRepo) {
  const verifiedOrder = orderNumber
    ? await repo.findVerifiedOrderForProduct(orderNumber, productId)
    : null;

  return repo.insertReview({
    productId,
    orderId: verifiedOrder ? verifiedOrder.id : null,
    reviewerName,
    rating,
    comment,
    isVerifiedBuyer: Boolean(verifiedOrder),
  });
}

export async function listAdminReviews(repo = reviewsRepo) {
  return repo.listAllReviews();
}

export async function moderateReview(id, isVisible, repo = reviewsRepo) {
  const updated = await repo.setReviewVisibility(id, Boolean(isVisible));
  if (!updated) {
    const err = new Error('Review not found');
    err.status = 404;
    throw err;
  }
  return updated;
}
