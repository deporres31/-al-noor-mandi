export const ORDERS_STORAGE_KEY = 'al-noor-mandi-orders-v1';

export const ORDER_TYPES = ['Delivery', 'Takeaway', 'Dine-in'];

/**
 * Validates and normalizes a 10-digit Indian mobile number.
 * Accepts optional +91 / 91 prefix, spaces, or hyphens.
 */
export function validateIndianMobile(rawValue) {
  const cleaned = String(rawValue || '').replace(/[\s\-()]/g, '');
  const withoutCountryCode = cleaned.replace(/^(?:\+91|91|0)/, '');

  if (!withoutCountryCode) {
    return {
      isValid: false,
      normalized: '',
      error: 'Mobile number is required.',
    };
  }

  if (!/^[6-9]\d{9}$/.test(withoutCountryCode)) {
    return {
      isValid: false,
      normalized: '',
      error: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
    };
  }

  return {
    isValid: true,
    normalized: `+91 ${withoutCountryCode.slice(0, 5)} ${withoutCountryCode.slice(5)}`,
    error: '',
  };
}

/**
 * Validates all checkout fields based on the selected order type.
 */
export function validateCheckoutForm(formData) {
  const errors = {};

  const trimmedName = formData.customerName.trim();
  if (!trimmedName) {
    errors.customerName = 'Customer name is required.';
  } else if (trimmedName.length < 2) {
    errors.customerName = 'Name must be at least 2 characters.';
  }

  const mobileCheck = validateIndianMobile(formData.mobile);
  if (!mobileCheck.isValid) {
    errors.mobile = mobileCheck.error;
  }

  if (!ORDER_TYPES.includes(formData.orderType)) {
    errors.orderType = 'Please select a valid order type.';
  }

  if (formData.orderType === 'Delivery') {
    const trimmedAddress = formData.deliveryAddress.trim();
    if (!trimmedAddress) {
      errors.deliveryAddress = 'Delivery address is required for delivery orders.';
    } else if (trimmedAddress.length < 8) {
      errors.deliveryAddress = 'Please enter a complete delivery address.';
    }
  }

  if (formData.orderType === 'Dine-in') {
    const trimmedTable = formData.tableNumber.trim();
    if (!trimmedTable) {
      errors.tableNumber = 'Table number is required for dine-in orders.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedMobile: mobileCheck.normalized,
  };
}

/**
 * Generates a unique demonstration order ID (e.g., ANM-20261222-4821).
 * Checks existing localStorage orders to avoid collisions.
 */
export function generateDemoOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');

  let existingIds = new Set();
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      existingIds = new Set(parsed.map((o) => o?.id).filter(Boolean));
    }
  } catch {
    // Ignore storage read errors
  }

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const candidate = `ANM-${y}${m}${d}-${rand}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }

  return `ANM-${y}${m}${d}-${Date.now().toString().slice(-5)}`;
}

/**
 * Saves a completed demo order to localStorage under ORDERS_STORAGE_KEY.
 */
export function saveDemoOrder(order) {
  try {
    const existingRaw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const list = Array.isArray(existing) ? existing : [];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...list]));
    return true;
  } catch {
    return false;
  }
}
