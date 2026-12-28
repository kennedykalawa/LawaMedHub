import test from 'node:test';
import assert from 'node:assert/strict';
import { moderateReview } from './reviews.service.js';

test('moderateReview toggles visibility and throws 404 when missing', async () => {
  await assert.rejects(
    () => moderateReview(99, false, { setReviewVisibility: async () => null }),
    /Review not found/
  );

  const res = await moderateReview(1, false, {
    setReviewVisibility: async (id, isVisible) => ({ id, is_visible: isVisible }),
  });
  assert.equal(res.is_visible, false);
});
