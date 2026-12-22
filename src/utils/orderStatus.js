export const PROGRESS_STATUSES = [
  'Order Placed',
  'Accepted',
  'Preparing',
  'Ready for Pickup / Out for Delivery',
  'Completed',
];

export const TERMINAL_STATUSES = ['Rejected', 'Cancelled'];

export const ALL_ORDER_STATUSES = [...PROGRESS_STATUSES, ...TERMINAL_STATUSES];

/**
 * Returns a context-aware label for step 4 based on orderType.
 */
export function getStepDisplayLabel(status, orderType) {
  if (status === 'Ready for Pickup / Out for Delivery') {
    if (orderType === 'Delivery') return 'Out for Delivery';
    if (orderType === 'Dine-in') return 'Ready to Serve';
    return 'Ready for Pickup';
  }
  return status;
}

/**
 * Returns ordered progress steps with display labels for a given orderType.
 */
export function getProgressSteps(orderType) {
  return PROGRESS_STATUSES.map((status, index) => ({
    key: status,
    stepNumber: index + 1,
    label: getStepDisplayLabel(status, orderType),
  }));
}

/**
 * Returns metadata (tone, description, stepIndex, isTerminal) for any order status.
 */
export function getStatusMeta(status, orderType) {
  const normalized = ALL_ORDER_STATUSES.includes(status) ? status : 'Order Placed';
  const stepIndex = PROGRESS_STATUSES.indexOf(normalized);

  if (normalized === 'Rejected') {
    return {
      status: normalized,
      label: 'Rejected',
      stepIndex: -1,
      isTerminal: true,
      tone: 'danger',
      description: 'This demo order could not be accepted by the kitchen.',
    };
  }

  if (normalized === 'Cancelled') {
    return {
      status: normalized,
      label: 'Cancelled',
      stepIndex: -1,
      isTerminal: true,
      tone: 'muted',
      description: 'This demo order was cancelled.',
    };
  }

  const descriptions = {
    'Order Placed': 'Your demonstration order has been received and logged.',
    Accepted: 'The kitchen has confirmed your order.',
    Preparing: 'Our chefs are preparing your Mandi and grilled dishes.',
    'Ready for Pickup / Out for Delivery':
      orderType === 'Delivery'
        ? 'Your order is out for delivery.'
        : 'Your order is freshly packed and ready.',
    Completed: 'Your demonstration order is complete. Enjoy your meal!',
  };

  return {
    status: normalized,
    label: getStepDisplayLabel(normalized, orderType),
    stepIndex,
    isTerminal: normalized === 'Completed',
    tone: normalized === 'Completed' ? 'success' : 'gold',
    description: descriptions[normalized],
  };
}

/**
 * Returns the next status in the normal progression, or null if terminal.
 */
export function getNextProgressStatus(currentStatus) {
  const idx = PROGRESS_STATUSES.indexOf(currentStatus);
  if (idx === -1 || idx >= PROGRESS_STATUSES.length - 1) return null;
  return PROGRESS_STATUSES[idx + 1];
}

/**
 * Masks an Indian mobile number for privacy in public order lookup.
 */
export function maskMobileNumber(mobile) {
  const digits = String(mobile || '').replace(/\D/g, '');
  if (digits.length < 4) return '••••••';
  return `••••••${digits.slice(-4)}`;
}
