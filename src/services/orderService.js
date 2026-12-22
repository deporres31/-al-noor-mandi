import { ORDERS_STORAGE_KEY } from '../utils/orderUtils';
import {
  ALL_ORDER_STATUSES,
  getStepDisplayLabel,
  isValidStatusTransition,
} from '../utils/orderStatus';
import {
  addAdminNotification,
  addCustomerNotification,
  emitSyncEvent,
} from './notificationService';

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
    emitSyncEvent(ORDERS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

function normalizeStatusHistory(order, status, createdAt) {
  if (Array.isArray(order.statusHistory) && order.statusHistory.length > 0) {
    return order.statusHistory.filter(
      (entry) => entry && typeof entry.status === 'string'
    );
  }

  return [
    {
      status,
      timestamp: createdAt,
      actor: 'Customer',
      note: 'Order placed via demo checkout',
    },
  ];
}

function normalizeOrderRecord(order) {
  const status = ALL_ORDER_STATUSES.includes(order.status)
    ? order.status
    : 'Order Placed';
  const createdAt = order.createdAt || new Date().toISOString();

  return {
    ...order,
    status,
    createdAt,
    updatedAt: order.updatedAt || createdAt,
    statusHistory: normalizeStatusHistory(order, status, createdAt),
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
  const now = order.createdAt || new Date().toISOString();

  const normalized = normalizeOrderRecord({
    ...order,
    status: 'Order Placed',
    createdAt: now,
    updatedAt: now,
    statusHistory: [
      {
        status: 'Order Placed',
        timestamp: now,
        actor: 'Customer',
        note: `${order.orderType} order placed via demo checkout`,
      },
    ],
  });

  writeOrdersSafely([normalized, ...existing]);

  addAdminNotification({
    type: 'NEW_ORDER',
    orderId: normalized.id,
    title: `New ${normalized.orderType} Order`,
    message: `${normalized.customerName} placed ${normalized.id} (₹${normalized.total}).`,
  });

  addCustomerNotification({
    type: 'ORDER_PLACED',
    orderId: normalized.id,
    status: 'Order Placed',
    title: `Order ${normalized.id} Placed`,
    message: `Your demo ${normalized.orderType.toLowerCase()} order (₹${normalized.total}) has been received.`,
  });

  return normalized;
}

export function updateDemoOrderStatus(orderId, nextStatus, options = {}) {
  if (!ALL_ORDER_STATUSES.includes(nextStatus)) return null;

  const query = String(orderId || '').trim().toUpperCase();
  const orders = readOrdersSafely().map(normalizeOrderRecord);
  let updatedRecord = null;
  const now = new Date().toISOString();
  const actor = options.actor || 'Admin';

  const nextOrders = orders.map((order) => {
    if (order.id.toUpperCase() !== query) return order;
    if (!isValidStatusTransition(order.status, nextStatus)) {
      return order;
    }

    const displayLabel = getStepDisplayLabel(nextStatus, order.orderType);
    const defaultNote =
      actor === 'Demo Preview'
        ? `Status simulated as ${displayLabel}`
        : `Updated to ${displayLabel} by ${actor}`;

    updatedRecord = normalizeOrderRecord({
      ...order,
      status: nextStatus,
      updatedAt: now,
      statusHistory: [
        ...order.statusHistory,
        {
          status: nextStatus,
          timestamp: now,
          actor,
          note: options.note || defaultNote,
        },
      ],
    });
    return updatedRecord;
  });

  if (!updatedRecord) return null;
  writeOrdersSafely(nextOrders);

  const displayLabel = getStepDisplayLabel(nextStatus, updatedRecord.orderType);

  addCustomerNotification({
    type: 'ORDER_STATUS',
    orderId: updatedRecord.id,
    status: nextStatus,
    title: `Order ${updatedRecord.id}: ${displayLabel}`,
    message: `Your ${updatedRecord.orderType.toLowerCase()} order is now ${displayLabel}.`,
  });

  if (nextStatus === 'Cancelled') {
    addAdminNotification({
      type: 'ORDER_CANCELLED',
      orderId: updatedRecord.id,
      title: `Order ${updatedRecord.id} Cancelled`,
      message: `${updatedRecord.customerName}'s order was marked Cancelled.`,
    });
  }

  return updatedRecord;
}
