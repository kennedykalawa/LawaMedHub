import * as imagesService from './images.service.js';

export async function uploadAsset(req, res, next) {
  try {
    const asset = await imagesService.saveUploadedAsset(req.file);
    res.status(201).json({ asset });
  } catch (err) {
    next(err);
  }
}

export async function serveAsset(req, res, next) {
  try {
    const asset = await imagesService.getAssetById(req.params.id);
    res.setHeader('Content-Type', asset.mime_type);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(asset.data);
  } catch (err) {
    next(err);
  }
}

export async function deleteAsset(req, res, next) {
  try {
    const result = await imagesService.removeAssetById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
