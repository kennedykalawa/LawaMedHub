import * as adminOrderService from './orders.admin.service.js';
import { validateStatusUpdatePayload } from './orders.validation.js';

export async function listAdmin(req, res, next) {
  try {
    const orders = await adminOrderService.getAdminOrders(req.query.tab || 'active');
    res.json({ orders });
  } catch (err) {
    next(err);
  }
}

export async function getAdminDetails(req, res, next) {
  try {
    const data = await adminOrderService.getAdminOrderDetails(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const payload = validateStatusUpdatePayload(req.body);
    const data = await adminOrderService.updateOrderStatusAsAdmin(req.params.id, payload);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function trash(req, res, next) {
  try {
    const order = await adminOrderService.moveOrderToTrash(req.params.id);
    res.json({ order });
  } catch (err) {
    next(err);
  }
}

export async function restore(req, res, next) {
  try {
    const order = await adminOrderService.restoreTrashedOrder(req.params.id);
    res.json({ order });
  } catch (err) {
    next(err);
  }
}

export async function purge(req, res, next) {
  try {
    const result = await adminOrderService.deleteOrderForever(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
