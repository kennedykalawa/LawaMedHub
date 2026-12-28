import multer from 'multer';

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/pdf',
]);

/**
 * Stores uploaded equipment images and spec sheets in memory
 * so they can be persisted directly into PostgreSQL stored_images.
 */
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      const err = new Error('Only PNG, JPEG, WEBP images and PDF spec sheets are allowed');
      err.status = 400;
      return cb(err);
    }
    return cb(null, true);
  },
});
