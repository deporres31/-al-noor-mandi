import { getStatusMeta } from '../../utils/orderStatus';

export default function AdminOverview({ overview, onSelectOrder, onNavigateTab }) {
  const breakdownEntries = Object.entries(overview.statusBreakdown);

  return (
    <div className="admin-panel">
      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <span className="admin-kpi-label">Total Demo Orders</span>
          <strong className="admin-kpi-value">{overview.totalOrders}</strong>
          <span className="admin-kpi-sub">Stored in this browser</span>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-label">Pending / Active</span>
          <strong className="admin-kpi-value admin-kpi-value--gold">
            {overview.pendingOrders}
          </strong>
          <span className="admin-kpi-sub">Placed, Accepted, Preparing, Ready</span>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-label">Completed Orders</span>
          <strong className="admin-kpi-value admin-kpi-value--success">
            {overview.completedOrders}
          </strong>
          <span className="admin-kpi-sub">Fulfilled demo orders</span>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-label">Total Demo Revenue</span>
          <strong className="admin-kpi-value">₹{overview.totalDemoRevenue}</strong>
          <span className="admin-kpi-sub">Excludes Cancelled &amp; Rejected</span>
        </div>
      </div>

      <div className="admin-overview-grid">
        <section className="admin-card" aria-labelledby="status-breakdown-heading">
          <h3 id="status-breakdown-heading" className="admin-card-title">
            Order Status Breakdown
          </h3>
          <ul className="admin-breakdown-list">
            {breakdownEntries.map(([status, count]) => {
              const meta = getStatusMeta(status, 'Delivery');
              const pct =
                overview.totalOrders > 0
                  ? Math.round((count / overview.totalOrders) * 100)
                  : 0;
              return (
                <li key={status} className="admin-breakdown-item">
                  <div className="admin-breakdown-top">
                    <span className="admin-breakdown-label">{status}</span>
                    <span className="admin-breakdown-count">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="admin-progress-track" aria-hidden="true">
                    <div
                      className={`admin-progress-fill tone-${meta.tone}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="admin-card" aria-labelledby="recent-orders-heading">
          <div className="admin-card-header-row">
            <h3 id="recent-orders-heading" className="admin-card-title">
              Recent Demo Orders
            </h3>
            <button
              type="button"
              className="admin-link-btn"
              onClick={() => onNavigateTab('orders')}
            >
              View All Orders →
            </button>
          </div>

          {overview.recentOrders.length === 0 ? (
            <p className="admin-empty-text">
              No demo orders yet. Place an order on the storefront to see live statistics.
            </p>
          ) : (
            <ul className="admin-recent-list">
              {overview.recentOrders.map((order) => {
                const meta = getStatusMeta(order.status, order.orderType);
                return (
                  <li key={order.id} className="admin-recent-item">
                    <div>
                      <strong className="admin-order-id">{order.id}</strong>
                      <p className="admin-order-meta">
                        {order.customerName} • {order.orderType} • ₹{order.total}
                      </p>
                    </div>
                    <div className="admin-recent-right">
                      <span className={`admin-badge tone-${meta.tone}`}>
                        {meta.label}
                      </span>
                      <button
                        type="button"
                        className="admin-small-btn"
                        onClick={() => onSelectOrder(order.id)}
                      >
                        Manage
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
