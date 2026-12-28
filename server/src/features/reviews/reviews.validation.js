export function validateReviewPayload(body = {}) {
  const productId = Number(body.productId);
  const reviewerName = String(body.reviewerName || '').trim();
  const rating = Number.parseInt(body.rating, 10);
  const comment = String(body.comment || '').trim();
  const orderNumber = String(body.orderNumber || '').trim().toUpperCase() || null;

  if (!Number.isFinite(productId) || !reviewerName || !comment || rating < 1 || rating > 5) {
    const err = new Error('Valid productId, reviewerName, rating (1-5), and comment are required');
    err.status = 400;
    throw err;
  }

  return { productId, reviewerName, rating, comment, orderNumber };
}
