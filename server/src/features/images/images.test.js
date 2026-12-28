import test from 'node:test';
import assert from 'node:assert/strict';
import { getAssetById, saveUploadedAsset } from './images.service.js';

test('saveUploadedAsset stores buffer and returns /api/images/:id url', async () => {
  const stored = [];
  const fakeRepo = {
    async insertStoredImage(entry) {
      stored.push(entry);
      return entry;
    },
  };

  const result = await saveUploadedAsset(
    { mimetype: 'image/png', buffer: Buffer.from('png-data') },
    fakeRepo
  );

  assert.match(result.id, /^img_[a-f0-9]{24}$/);
  assert.equal(result.url, `/api/images/${result.id}`);
  assert.equal(stored.length, 1);
});

test('saveUploadedAsset rejects missing file and getAssetById rejects unknown id', async () => {
  await assert.rejects(() => saveUploadedAsset(null, {}), /No file uploaded/);
  await assert.rejects(
    () => getAssetById('missing', { findStoredImageById: async () => null }),
    /Asset not found/
  );
});
