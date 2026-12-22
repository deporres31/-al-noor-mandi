import { useMemo, useState } from 'react';
import { getAllowedAdminActions } from '../../utils/adminStats';
import {
  ALL_ORDER_STATUSES,
  formatOrderTimestamp,
  getStatusMeta,
  getStepDisplayLabel,
  maskMobileNumber,
} from '../../utils/orderStatus';

export default function AdminOrders({
  orders,
  selectedOrderId,
  onSelectOrder,
  onUpdateStatus,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingConfirmAction, setPendingConfirmAction] = useState(null);

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === 'All' || order.status === statusFilter;
      const matchesQuery =
        !query ||
        order.id.toLowerCase().includes(query) ||
        (order.customerName || '').toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, searchQuery]);

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const handleActionClick = (action) => {
    if (!activeOrder) return;
    if (action.requiresConfirm) {
      setPendingConfirmAction(action);
      return;
    }
    setPendingConfirmAction(null);
    onUpdateStatus(activeOrder.id, action.nextStatus);
  };

  const confirmAction = () => {
    if (!activeOrder || !pendingConfirmAction) return;
    onUpdateStatus(activeOrder.id, pendingConfirmAction.nextStatus);
    setPendingConfirmAction(null);
  };

  const activeMeta = activeOrder
    ? getStatusMeta(activeOrder.status, activeOrder.orderType)
    : null;
  const allowedActions = activeOrder
    ? getAllowedAdminActions(activeOrder.status, activeOrder.orderType)
    : [];

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <label htmlFor="admin-order-search" className="sr-only">
            Search orders by ID or customer name
          </label>
          <input
            id="admin-order-search"
            type="search"
            className="admin-input"
            placeholder="Search by Order ID or Customer Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="admin-filter-pills" role="tablist" aria-label="Filter by order status">
          {['All', ...ALL_ORDER_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={statusFilter === status}
              className={`admin-filter-pill ${statusFilter === status ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-orders-layout">
        <section className="admin-card admin-orders-list-card" aria-label="Stored orders">
          <h3 className="admin-card-title">
            Orders ({filteredOrders.length})
          </h3>

          {filteredOrders.length === 0 ? (
            <p className="admin-empty-text">
              No orders match the current filter.
            </p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => {
                    const meta = getStatusMeta(order.status, order.orderType);
                    const isSelected = order.id === selectedOrderId;
                    return (
                      <tr
                        key={order.id}
                        className={isSelected ? 'is-selected' : ''}
                      >
                        <td className="admin-mono">{order.id}</td>
                        <td>
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td>{order.customerName}</td>
                        <td>{order.orderType}</td>
                        <td>
                          <span className={`admin-badge tone-${meta.tone}`}>
                            {meta.label}
                          </span>
                        </td>
                        <td className="admin-price">₹{order.total}</td>
                        <td>
                          <button
                            type="button"
                            className="admin-small-btn"
                            onClick={() => {
                              setPendingConfirmAction(null);
                              onSelectOrder(order.id);
                            }}
                          >
                            {isSelected ? 'Viewing' : 'Details'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="admin-card admin-order-detail-card" aria-label="Order details">
          {!activeOrder || !activeMeta ? (
            <div className="admin-detail-empty">
              <h3 className="admin-card-title">Order Details</h3>
              <p className="admin-empty-text">
                Select any order from the list to inspect items and update its status.
              </p>
            </div>
          ) : (
            <div className="admin-detail-body">
              <div className="admin-detail-header">
                <div>
                  <span className="admin-detail-eyebrow">Demo Order</span>
                  <h3 className="admin-card-title">{activeOrder.id}</h3>
                </div>
                <span className={`admin-badge tone-${activeMeta.tone}`}>
                  {activeMeta.label}
                </span>
              </div>

              <div className="admin-detail-meta">
                <div>
                  <span>Customer</span>
                  <strong>{activeOrder.customerName}</strong>
                </div>
                <div>
                  <span>Mobile (Masked)</span>
                  <strong>{maskMobileNumber(activeOrder.mobile)}</strong>
                </div>
                <div>
                  <span>Order Type</span>
                  <strong>{activeOrder.orderType}</strong>
                </div>
                <div>
                  <span>Placed</span>
                  <strong>{formatOrderTimestamp(activeOrder.createdAt)}</strong>
                </div>
                {activeOrder.tableNumber && (
                  <div>
                    <span>Table</span>
                    <strong>{activeOrder.tableNumber}</strong>
                  </div>
                )}
                {activeOrder.deliveryAddress && (
                  <div className="admin-detail-full">
                    <span>Delivery Area / Address</span>
                    <strong>{activeOrder.deliveryAddress}</strong>
                  </div>
                )}
                {activeOrder.specialInstructions && (
                  <div className="admin-detail-full">
                    <span>Special Instructions</span>
                    <strong>{activeOrder.specialInstructions}</strong>
                  </div>
                )}
              </div>

              <div className="admin-detail-items">
                <h4>Items</h4>
                <ul>
                  {activeOrder.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </li>
                  ))}
                </ul>
                <div className="admin-detail-totals">
                  <div>
                    <span>Subtotal</span>
                    <span>₹{activeOrder.subtotal}</span>
                  </div>
                  <div>
                    <span>GST (5%)</span>
                    <span>₹{activeOrder.tax}</span>
                  </div>
                  <div className="admin-detail-total-row">
                    <span>Total</span>
                    <span>₹{activeOrder.total}</span>
                  </div>
                </div>
              </div>

              {Array.isArray(activeOrder.statusHistory) && activeOrder.statusHistory.length > 0 && (
                <div className="admin-detail-history">
                  <h4>Status History</h4>
                  <ol className="admin-history-list">
                    {activeOrder.statusHistory.map((entry, idx) => (
                      <li key={`${entry.status}-${entry.timestamp}-${idx}`}>
                        <div className="admin-history-top">
                          <strong>
                            {getStepDisplayLabel(entry.status, activeOrder.orderType)}
                          </strong>
                          <span>{formatOrderTimestamp(entry.timestamp)}</span>
                        </div>
                        <p>
                          {entry.actor}
                          {entry.note ? ` — ${entry.note}` : ''}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="admin-detail-actions">
                <h4>Update Order Status</h4>
                {allowedActions.length === 0 ? (
                  <p className="admin-empty-text">
                    This order is in a terminal state ({activeOrder.status}) and cannot be
                    transitioned further.
                  </p>
                ) : (
                  <div className="admin-action-buttons">
                    {allowedActions.map((action) => (
                      <button
                        key={action.nextStatus}
                        type="button"
                        className={`admin-action-btn tone-${action.tone}`}
                        onClick={() => handleActionClick(action)}
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}

                {pendingConfirmAction && (
                  <div className="admin-confirm-box" role="alert">
                    <p>
                      Are you sure you want to mark <strong>{activeOrder.id}</strong> as{' '}
                      <strong>{pendingConfirmAction.nextStatus}</strong>?
                    </p>
                    <div className="admin-confirm-buttons">
                      <button
                        type="button"
                        className="admin-action-btn tone-danger"
                        onClick={confirmAction}
                      >
                        Confirm {pendingConfirmAction.label}
                      </button>
                      <button
                        type="button"
                        className="admin-small-btn"
                        onClick={() => setPendingConfirmAction(null)}
                      >
                        Keep Current Status
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
