import test from 'node:test';
import assert from 'node:assert/strict';
import { submitReview } from './reviews.service.js';
import { validateReviewPayload } from './reviews.validation.js';

test('validateReviewPayload checks rating bounds 1-5', () => {
  assert.throws(
    () => validateReviewPayload({ productId: 1, reviewerName: 'Ada', rating: 6, comment: 'Nice' }),
    /rating \(1-5\)/
  );
  const valid = validateReviewPayload({
    productId: 1,
    reviewerName: 'Ada',
    rating: 5,
    comment: 'Accurate readings',
    orderNumber: 'lmh-1001',
  });
  assert.equal(valid.orderNumber, 'LMH-1001');
});

test('submitReview sets isVerifiedBuyer when delivered LMH order matches', async () => {
  const fakeRepo = {
    async findVerifiedOrderForProduct(orderNumber) {
      return orderNumber === 'LMH-1001' ? { id: 10 } : null;
    },
    async insertReview(entry) {
      return { id: 1, ...entry };
    },
  };

  const verified = await submitReview(
    { productId: 2, reviewerName: 'Dr. K', rating: 5, comment: 'Fast delivery', orderNumber: 'LMH-1001' },
    fakeRepo
  );
  assert.equal(verified.isVerifiedBuyer, true);
  assert.equal(verified.orderId, 10);
});
