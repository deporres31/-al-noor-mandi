import { ORDERS_STORAGE_KEY } from '../utils/orderUtils';
import { ALL_ORDER_STATUSES } from '../utils/orderStatus';

/**
 * Order service abstraction (currently backed by localStorage).
 * Designed with clean repository methods for future Supabase integration.
 */

function readOrdersSafely() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) => entry && typeof entry === 'object' && typeof entry.id === 'string'
    );
  } catch {
    return [];
  }
}

function writeOrdersSafely(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return true;
  } catch {
    return false;
  }
}

function normalizeOrderRecord(order) {
  const status = ALL_ORDER_STATUSES.includes(order.status)
    ? order.status
    : 'Order Placed';

  return {
    ...order,
    status,
    updatedAt: order.updatedAt || order.createdAt || new Date().toISOString(),
  };
}

export function getAllDemoOrders() {
  return readOrdersSafely().map(normalizeOrderRecord);
}

export function getDemoOrderById(orderId) {
  const query = String(orderId || '').trim().toUpperCase();
  if (!query) return null;

  const orders = getAllDemoOrders();
  return orders.find((order) => order.id.toUpperCase() === query) || null;
}

export function createDemoOrderRecord(order) {
  const existing = readOrdersSafely();
  const normalized = normalizeOrderRecord({
    ...order,
    status: 'Order Placed',
    updatedAt: order.createdAt || new Date().toISOString(),
  });

  writeOrdersSafely([normalized, ...existing]);
  return normalized;
}

export function updateDemoOrderStatus(orderId, nextStatus) {
  if (!ALL_ORDER_STATUSES.includes(nextStatus)) return null;

  const query = String(orderId || '').trim().toUpperCase();
  const orders = readOrdersSafely();
  let updatedRecord = null;

  const nextOrders = orders.map((order) => {
    if (order.id.toUpperCase() !== query) return order;
    updatedRecord = normalizeOrderRecord({
      ...order,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    });
    return updatedRecord;
  });

  if (!updatedRecord) return null;
  writeOrdersSafely(nextOrders);
  return updatedRecord;
}
