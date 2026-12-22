export const CUSTOMER_NOTIFICATIONS_KEY = 'al-noor-mandi-customer-notifications-v1';
export const ADMIN_NOTIFICATIONS_KEY = 'al-noor-mandi-admin-notifications-v1';
export const SYNC_EVENT_NAME = 'al-noor-mandi:sync';

const MAX_NOTIFICATIONS = 30;

export function emitSyncEvent(key) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(SYNC_EVENT_NAME, { detail: { key } }));
}

function readNotifications(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n) => n && typeof n === 'object' && typeof n.id === 'string'
    );
  } catch {
    return [];
  }
}

function writeNotifications(storageKey, items) {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(items.slice(0, MAX_NOTIFICATIONS))
    );
    emitSyncEvent(storageKey);
    return true;
  } catch {
    return false;
  }
}

function addNotification(storageKey, payload) {
  const current = readNotifications(storageKey);
  const newNotification = {
    id: `notif-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    createdAt: new Date().toISOString(),
    read: false,
    ...payload,
  };
  writeNotifications(storageKey, [newNotification, ...current]);
  return newNotification;
}

function markNotificationRead(storageKey, notificationId) {
  const current = readNotifications(storageKey);
  const next = current.map((n) =>
    n.id === notificationId ? { ...n, read: true } : n
  );
  writeNotifications(storageKey, next);
  return next;
}

function markAllNotificationsRead(storageKey) {
  const current = readNotifications(storageKey);
  const next = current.map((n) => ({ ...n, read: true }));
  writeNotifications(storageKey, next);
  return next;
}

function clearNotifications(storageKey) {
  writeNotifications(storageKey, []);
  return [];
}

/* Customer Notifications */
export const getCustomerNotifications = () =>
  readNotifications(CUSTOMER_NOTIFICATIONS_KEY);

export const addCustomerNotification = (payload) =>
  addNotification(CUSTOMER_NOTIFICATIONS_KEY, payload);

export const markCustomerNotificationRead = (id) =>
  markNotificationRead(CUSTOMER_NOTIFICATIONS_KEY, id);

export const markAllCustomerNotificationsRead = () =>
  markAllNotificationsRead(CUSTOMER_NOTIFICATIONS_KEY);

export const clearCustomerNotifications = () =>
  clearNotifications(CUSTOMER_NOTIFICATIONS_KEY);

/* Admin Notifications */
export const getAdminNotifications = () =>
  readNotifications(ADMIN_NOTIFICATIONS_KEY);

export const addAdminNotification = (payload) =>
  addNotification(ADMIN_NOTIFICATIONS_KEY, payload);

export const markAdminNotificationRead = (id) =>
  markNotificationRead(ADMIN_NOTIFICATIONS_KEY, id);

export const markAllAdminNotificationsRead = () =>
  markAllNotificationsRead(ADMIN_NOTIFICATIONS_KEY);

export const clearAdminNotifications = () =>
  clearNotifications(ADMIN_NOTIFICATIONS_KEY);
