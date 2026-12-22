import { useState } from 'react';
import { useCrossTabSync } from '../hooks/useCrossTabSync';
import {
  getAllDemoOrders,
  getDemoOrderById,
  updateDemoOrderStatus,
} from '../services/orderService';
import {
  formatOrderTimestamp,
  getNextProgressStatus,
  getProgressSteps,
  getStatusMeta,
  getStepDisplayLabel,
  maskMobileNumber,
} from '../utils/orderStatus';
import { ORDERS_STORAGE_KEY } from '../utils/orderUtils';
import './OrderTrackingSection.css';

export default function OrderTrackingSection({ selectedOrderId }) {
  const [lookupInput, setLookupInput] = useState(selectedOrderId || '');
  const [activeOrder, setActiveOrder] = useState(() =>
    selectedOrderId ? getDemoOrderById(selectedOrderId) : null
  );
  const [lookupError, setLookupError] = useState('');
  const [recentOrders, setRecentOrders] = useState(() => getAllDemoOrders().slice(0, 4));

  useCrossTabSync([ORDERS_STORAGE_KEY], () => {
    setRecentOrders(getAllDemoOrders().slice(0, 4));
    if (activeOrder?.id) {
      const refreshed = getDemoOrderById(activeOrder.id);
      if (refreshed) {
        setActiveOrder(refreshed);
      }
    }
  });

  const handleLookup = (e) => {
    e.preventDefault();
    const trimmed = lookupInput.trim();

    if (!trimmed) {
      setLookupError('Please enter your Demo Order ID (for example, ANM-20261222-4821).');
      setActiveOrder(null);
      return;
    }

    const found = getDemoOrderById(trimmed);
    if (!found) {
      setLookupError(
        `No demonstration order found for "${trimmed}". Please check the Order ID and try again.`
      );
      setActiveOrder(null);
      return;
    }

    setLookupError('');
    setActiveOrder(found);
  };

  const handleQuickSelect = (orderId) => {
    setLookupInput(orderId);
    const found = getDemoOrderById(orderId);
    if (found) {
      setActiveOrder(found);
      setLookupError('');
    }
  };

  const handleSimulateStatus = (nextStatus) => {
    if (!activeOrder || !nextStatus) return;
    const updated = updateDemoOrderStatus(activeOrder.id, nextStatus, {
      actor: 'Demo Preview',
    });
    if (updated) {
      setActiveOrder(updated);
      setRecentOrders(getAllDemoOrders().slice(0, 4));
    }
  };

  const statusMeta = activeOrder
    ? getStatusMeta(activeOrder.status, activeOrder.orderType)
    : null;
  const progressSteps = activeOrder
    ? getProgressSteps(activeOrder.orderType)
    : getProgressSteps('Delivery');
  const nextStatus = activeOrder ? getNextProgressStatus(activeOrder.status) : null;

  return (
    <section id="track-order" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Demonstration Order Tracking</span>
          <h2 className="section-title">Track Your Order</h2>
          <p className="section-subtitle">
            Enter your Demo Order ID to view live order progress saved in this browser.
            (Demonstration system only — no real delivery tracking.)
          </p>
          <div className="gold-divider" />
        </div>

        <div className="tracking-card">
          <form className="tracking-lookup-form" onSubmit={handleLookup} noValidate>
            <label htmlFor="order-id-lookup" className="sr-only">
              Demo Order ID
            </label>
            <input
              id="order-id-lookup"
              type="text"
              className={`tracking-input ${lookupError ? 'tracking-input--error' : ''}`}
              placeholder="Enter Demo Order ID (e.g., ANM-20261222-4821)"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              aria-invalid={Boolean(lookupError)}
              aria-describedby={lookupError ? 'tracking-lookup-error' : undefined}
            />
            <button type="submit" className="btn btn-primary tracking-submit-btn">
              Track Order
            </button>
          </form>

          {lookupError && (
            <p id="tracking-lookup-error" className="tracking-error" role="alert">
              {lookupError}
            </p>
          )}

          {recentOrders.length > 0 && (
            <div className="tracking-recent">
              <span className="tracking-recent-label">Recent Demo Orders:</span>
              <div className="tracking-recent-pills">
                {recentOrders.map((order) => (
                  <button
                    key={order.id}
                    type="button"
                    className={`tracking-recent-pill ${
                      activeOrder?.id === order.id ? 'is-active' : ''
                    }`}
                    onClick={() => handleQuickSelect(order.id)}
                  >
                    {order.id}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeOrder && statusMeta ? (
            <div className="tracking-result">
              <div className="tracking-result-header">
                <div>
                  <span className="tracking-demo-tag">Demonstration Order</span>
                  <h3 className="tracking-order-id">{activeOrder.id}</h3>
                  <p className="tracking-order-time">
                    Placed on{' '}
                    {new Date(activeOrder.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>

                <span className={`tracking-status-badge tone-${statusMeta.tone}`}>
                  {statusMeta.label}
                </span>
              </div>

              <p className="tracking-status-desc">{statusMeta.description}</p>

              {statusMeta.isTerminal && statusMeta.stepIndex === -1 ? (
                <div className={`tracking-terminal-alert tone-${statusMeta.tone}`} role="status">
                  <strong>Order {statusMeta.label}:</strong> {statusMeta.description}
                </div>
              ) : (
                <ol className="tracking-stepper" aria-label="Order progress">
                  {progressSteps.map((step, index) => {
                    const isCompleted = index < statusMeta.stepIndex;
                    const isCurrent = index === statusMeta.stepIndex;
                    const stepState = isCompleted
                      ? 'is-completed'
                      : isCurrent
                        ? 'is-current'
                        : 'is-upcoming';

                    return (
                      <li key={step.key} className={`tracking-step ${stepState}`}>
                        <span className="tracking-step-dot" aria-hidden="true">
                          {isCompleted ? '✓' : step.stepNumber}
                        </span>
                        <span className="tracking-step-label">{step.label}</span>
                      </li>
                    );
                  })}
                </ol>
              )}

              <div className="tracking-details-grid">
                <div className="tracking-info-box">
                  <h4 className="tracking-box-title">Order Information</h4>
                  <div className="tracking-info-rows">
                    <div className="tracking-info-row">
                      <span>Customer</span>
                      <span>{activeOrder.customerName}</span>
                    </div>
                    <div className="tracking-info-row">
                      <span>Mobile</span>
                      <span>{maskMobileNumber(activeOrder.mobile)}</span>
                    </div>
                    <div className="tracking-info-row">
                      <span>Order Type</span>
                      <span>{activeOrder.orderType}</span>
                    </div>
                    {activeOrder.tableNumber && (
                      <div className="tracking-info-row">
                        <span>Table</span>
                        <span>{activeOrder.tableNumber}</span>
                      </div>
                    )}
                    {activeOrder.specialInstructions && (
                      <div className="tracking-info-row tracking-info-row--stack">
                        <span>Special Instructions</span>
                        <span>{activeOrder.specialInstructions}</span>
                      </div>
                    )}
                    <div className="tracking-info-row">
                      <span>Last Updated</span>
                      <span>{formatOrderTimestamp(activeOrder.updatedAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="tracking-info-box">
                  <h4 className="tracking-box-title">Items &amp; Total</h4>
                  <ul className="tracking-items-list">
                    {activeOrder.items.map((item) => (
                      <li key={item.id} className="tracking-item-row">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span>₹{item.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="tracking-totals">
                    <div className="tracking-info-row">
                      <span>Subtotal</span>
                      <span>₹{activeOrder.subtotal}</span>
                    </div>
                    <div className="tracking-info-row">
                      <span>GST (5%)</span>
                      <span>₹{activeOrder.tax}</span>
                    </div>
                    <div className="tracking-info-row tracking-total-final">
                      <span>Total</span>
                      <span>₹{activeOrder.total}</span>
                    </div>
                  </div>
                </div>
              </div>

              {Array.isArray(activeOrder.statusHistory) && activeOrder.statusHistory.length > 0 && (
                <div className="tracking-info-box">
                  <h4 className="tracking-box-title">Status History</h4>
                  <ol className="tracking-history-list">
                    {activeOrder.statusHistory.map((entry, idx) => (
                      <li key={`${entry.status}-${entry.timestamp}-${idx}`} className="tracking-history-item">
                        <span className="tracking-history-dot" aria-hidden="true" />
                        <div className="tracking-history-body">
                          <div className="tracking-history-top">
                            <strong>
                              {getStepDisplayLabel(entry.status, activeOrder.orderType)}
                            </strong>
                            <span>{formatOrderTimestamp(entry.timestamp)}</span>
                          </div>
                          {entry.note && (
                            <p className="tracking-history-note">{entry.note}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="tracking-footer-bar">
                <a href="#menu" className="btn btn-outline">
                  Back to Menu
                </a>

                <div className="tracking-demo-controls" aria-label="Demo status simulator">
                  <span className="tracking-demo-controls-label">
                    Demo Preview Controls:
                  </span>
                  {nextStatus && (
                    <button
                      type="button"
                      className="tracking-sim-btn"
                      onClick={() => handleSimulateStatus(nextStatus)}
                    >
                      Advance → {nextStatus === 'Ready for Pickup / Out for Delivery'
                        ? activeOrder.orderType === 'Delivery'
                          ? 'Out for Delivery'
                          : 'Ready for Pickup'
                        : nextStatus}
                    </button>
                  )}
                  {activeOrder.status !== 'Cancelled' &&
                    activeOrder.status !== 'Rejected' &&
                    activeOrder.status !== 'Completed' && (
                      <>
                        <button
                          type="button"
                          className="tracking-sim-btn tracking-sim-btn--muted"
                          onClick={() => handleSimulateStatus('Cancelled')}
                        >
                          Mark Cancelled
                        </button>
                        <button
                          type="button"
                          className="tracking-sim-btn tracking-sim-btn--danger"
                          onClick={() => handleSimulateStatus('Rejected')}
                        >
                          Mark Rejected
                        </button>
                      </>
                    )}
                </div>
              </div>
            </div>
          ) : (
            <div className="tracking-empty-state">
              <p>
                Place a demo order from the menu or enter an existing Demo Order ID above to
                inspect its live status.
              </p>
              <a href="#menu" className="btn btn-outline">
                Explore Menu
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
