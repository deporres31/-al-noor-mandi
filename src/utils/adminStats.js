import { ALL_ORDER_STATUSES, maskMobileNumber } from './orderStatus';

const ACTIVE_PENDING_STATUSES = new Set([
  'Order Placed',
  'Accepted',
  'Preparing',
  'Ready for Pickup / Out for Delivery',
]);

/**
 * Computes real-time dashboard overview metrics from stored demo orders.
 */
export function computeOrderOverview(orders) {
  const list = Array.isArray(orders) ? orders : [];

  const statusBreakdown = ALL_ORDER_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  let pendingOrders = 0;
  let completedOrders = 0;
  let totalDemoRevenue = 0;

  for (const order of list) {
    const status = ALL_ORDER_STATUSES.includes(order.status)
      ? order.status
      : 'Order Placed';

    statusBreakdown[status] += 1;

    if (ACTIVE_PENDING_STATUSES.has(status)) {
      pendingOrders += 1;
    }
    if (status === 'Completed') {
      completedOrders += 1;
    }
    if (status !== 'Cancelled' && status !== 'Rejected') {
      totalDemoRevenue += Number(order.total) || 0;
    }
  }

  return {
    totalOrders: list.length,
    pendingOrders,
    completedOrders,
    totalDemoRevenue,
    statusBreakdown,
    recentOrders: list.slice(0, 5),
  };
}

/**
 * Returns valid next status transitions for an order in the admin panel.
 */
export function getAllowedAdminActions(status, orderType) {
  const readyLabel =
    orderType === 'Delivery'
      ? 'Mark Out for Delivery'
      : orderType === 'Dine-in'
        ? 'Mark Ready to Serve'
        : 'Mark Ready for Pickup';

  switch (status) {
    case 'Order Placed':
      return [
        { nextStatus: 'Accepted', label: 'Accept Order', tone: 'primary' },
        { nextStatus: 'Rejected', label: 'Reject', tone: 'danger', requiresConfirm: true },
        { nextStatus: 'Cancelled', label: 'Cancel', tone: 'muted', requiresConfirm: true },
      ];
    case 'Accepted':
      return [
        { nextStatus: 'Preparing', label: 'Start Preparing', tone: 'primary' },
        { nextStatus: 'Cancelled', label: 'Cancel', tone: 'muted', requiresConfirm: true },
      ];
    case 'Preparing':
      return [
        {
          nextStatus: 'Ready for Pickup / Out for Delivery',
          label: readyLabel,
          tone: 'primary',
        },
        { nextStatus: 'Cancelled', label: 'Cancel', tone: 'muted', requiresConfirm: true },
      ];
    case 'Ready for Pickup / Out for Delivery':
      return [
        { nextStatus: 'Completed', label: 'Mark Completed', tone: 'success' },
        { nextStatus: 'Cancelled', label: 'Cancel', tone: 'muted', requiresConfirm: true },
      ];
    default:
      return [];
  }
}

/**
 * Aggregates customer profiles and order history from stored demo orders
 * while masking sensitive contact details.
 */
export function aggregateCustomersFromOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  const map = new Map();

  for (const order of list) {
    const maskedPhone = maskMobileNumber(order.mobile);
    const key = `${(order.customerName || 'Guest').trim().toLowerCase()}__${maskedPhone}`;

    if (!map.has(key)) {
      map.set(key, {
        key,
        name: order.customerName || 'Guest',
        maskedMobile: maskedPhone,
        orderCount: 0,
        totalSpend: 0,
        lastOrderAt: order.createdAt,
        orders: [],
      });
    }

    const entry = map.get(key);
    entry.orderCount += 1;
    if (order.status !== 'Cancelled' && order.status !== 'Rejected') {
      entry.totalSpend += Number(order.total) || 0;
    }
    if (new Date(order.createdAt) > new Date(entry.lastOrderAt)) {
      entry.lastOrderAt = order.createdAt;
    }
    entry.orders.push({
      id: order.id,
      createdAt: order.createdAt,
      orderType: order.orderType,
      status: order.status,
      total: order.total,
      itemCount: Array.isArray(order.items)
        ? order.items.reduce((sum, item) => sum + (item.quantity || 1), 0)
        : 0,
    });
  }

  return Array.from(map.values()).sort(
    (a, b) => new Date(b.lastOrderAt) - new Date(a.lastOrderAt)
  );
}
