import crypto from 'node:crypto';
import * as imagesRepo from './images.repo.js';

/**
 * Persists an uploaded image or PDF spec sheet directly in PostgreSQL
 * so media survives Render container restarts without external storage.
 */
export async function saveUploadedAsset(file, repo = imagesRepo) {
  if (!file || !file.buffer) {
    const err = new Error('No file uploaded');
    err.status = 400;
    throw err;
  }

  const id = `img_${crypto.randomBytes(12).toString('hex')}`;
  await repo.insertStoredImage({
    id,
    mimeType: file.mimetype,
    data: file.buffer,
  });

  return {
    id,
    mimeType: file.mimetype,
    url: `/api/images/${id}`,
  };
}

export async function getAssetById(id, repo = imagesRepo) {
  const asset = await repo.findStoredImageById(id);
  if (!asset) {
    const err = new Error('Asset not found');
    err.status = 404;
    throw err;
  }
  return asset;
}

export async function removeAssetById(id, repo = imagesRepo) {
  const deleted = await repo.deleteStoredImageById(id);
  if (!deleted) {
    const err = new Error('Asset not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}
