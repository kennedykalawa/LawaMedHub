import * as ordersService from './orders.service.js';
import * as trackingService from './orders.tracking.service.js';
import { validateOrderPayload } from './orders.validation.js';

export async function create(req, res, next) {
  try {
    const payload = validateOrderPayload(req.body);
    const result = await ordersService.placeOrder(payload);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function track(req, res, next) {
  try {
    const result = await trackingService.lookupOrderTracking({
      orderNumber: req.params.orderNumber,
      token: req.query.token,
      phoneLast4: req.query.phoneLast4,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function receive(req, res, next) {
  try {
    const result = await trackingService.confirmGoodsReceived({
      orderNumber: req.params.orderNumber,
      token: req.body?.token || req.query.token,
      phoneLast4: req.body?.phoneLast4 || req.query.phoneLast4,
      note: req.body?.note,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
}
