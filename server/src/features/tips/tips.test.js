import test from 'node:test';
import assert from 'node:assert/strict';
import { createHealthTip, removeHealthTip } from './tips.service.js';
import { validateTipPayload } from './tips.validation.js';

test('validateTipPayload requires title, summary, and content', () => {
  assert.throws(() => validateTipPayload({ title: '', summary: 's', content: 'c' }), /required/);
  const valid = validateTipPayload({
    title: 'Blood Pressure Cuff Sizing',
    category: 'Diagnostics',
    summary: 'Using the wrong cuff skews readings.',
    content: 'Always match bladder width to 40% of arm circumference.',
  });
  assert.equal(valid.category, 'Diagnostics');
});

test('createHealthTip and removeHealthTip handle persistence and 404', async () => {
  const created = await createHealthTip(
    { title: 'Tip 1', category: 'General', summary: 'Sum', content: 'Body', isPublished: true },
    { insertTip: async (t) => ({ id: 1, ...t }) }
  );
  assert.equal(created.title, 'Tip 1');

  await assert.rejects(
    () => removeHealthTip(99, { deleteTipById: async () => false }),
    /Health tip not found/
  );
});
