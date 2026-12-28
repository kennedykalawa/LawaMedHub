import * as adminRepo from './orders.admin.repo.js';
import * as ordersRepo from './orders.repo.js';
import * as trackingRepo from './orders.tracking.repo.js';

export async function getAdminOrders(tab = 'active', repo = adminRepo) {
  return repo.listOrdersByTab(tab);
}

export async function getAdminOrderDetails(id, deps = {}) {
  const aRepo = deps.adminRepo || adminRepo;
  const oRepo = deps.ordersRepo || ordersRepo;
  const tRepo = deps.trackingRepo || trackingRepo;

  const order = await aRepo.findOrderById(id);
  if (!order) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }
  const [items, events] = await Promise.all([
    oRepo.findOrderItems(order.id),
    tRepo.listTrackingEvents(order.id),
  ]);
  return { order, items, events };
}

export async function updateOrderStatusAsAdmin(id, { status, location, note }, deps = {}) {
  const aRepo = deps.adminRepo || adminRepo;
  const tRepo = deps.trackingRepo || trackingRepo;

  const existing = await aRepo.findOrderById(id);
  if (!existing) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }

  const updated = await tRepo.updateOrderStatus(id, status);
  await tRepo.insertTrackingEvent({
    orderId: id,
    status,
    location: location || 'LawaMedHub Dispatch',
    note: note || `Order marked ${status}`,
  });

  const events = await tRepo.listTrackingEvents(id);
  return { order: updated, events };
}

export async function moveOrderToTrash(id, repo = adminRepo) {
  const updated = await repo.softDeleteOrder(id);
  if (!updated) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }
  return updated;
}

export async function restoreTrashedOrder(id, repo = adminRepo) {
  const updated = await repo.restoreOrder(id);
  if (!updated) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }
  return updated;
}

export async function deleteOrderForever(id, repo = adminRepo) {
  const deleted = await repo.purgeOrder(id);
  if (!deleted) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}
