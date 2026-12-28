import * as tipsService from './tips.service.js';
import { validateTipPayload } from './tips.validation.js';

export async function listPublic(_req, res, next) {
  try {
    const tips = await tipsService.getPublishedTips();
    res.json({ tips });
  } catch (err) {
    next(err);
  }
}

export async function listAdmin(_req, res, next) {
  try {
    const tips = await tipsService.getAllTips();
    res.json({ tips });
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const payload = validateTipPayload(req.body);
    const tip = await tipsService.createHealthTip(payload);
    res.status(201).json({ tip });
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const result = await tipsService.removeHealthTip(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
