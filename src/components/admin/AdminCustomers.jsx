import { useState } from 'react';
import { getStatusMeta } from '../../utils/orderStatus';

export default function AdminCustomers({ customers, onSelectOrder }) {
  const [expandedKey, setExpandedKey] = useState(null);

  return (
    <div className="admin-panel">
      <div className="admin-card">
        <div className="admin-card-header-row">
          <div>
            <h3 className="admin-card-title">
              Demo Customers ({customers.length})
            </h3>
            <p className="admin-sub-note">
              Aggregated from locally stored demo orders. Mobile numbers are masked and full
              street addresses are omitted for privacy.
            </p>
          </div>
        </div>

        {customers.length === 0 ? (
          <p className="admin-empty-text">
            No customer records yet. Place a demonstration order to populate customer history.
          </p>
        ) : (
          <div className="admin-customers-list">
            {customers.map((customer) => {
              const isExpanded = expandedKey === customer.key;
              return (
                <div key={customer.key} className="admin-customer-card">
                  <div className="admin-customer-row">
                    <div>
                      <strong className="admin-customer-name">{customer.name}</strong>
                      <p className="admin-order-meta">
                        Mobile: {customer.maskedMobile} • Last order:{' '}
                        {new Date(customer.lastOrderAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="admin-customer-stats">
                      <span>
                        <strong>{customer.orderCount}</strong>{' '}
                        {customer.orderCount === 1 ? 'order' : 'orders'}
                      </span>
                      <span className="admin-price">₹{customer.totalSpend}</span>
                      <button
                        type="button"
                        className="admin-small-btn"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedKey(isExpanded ? null : customer.key)
                        }
                      >
                        {isExpanded ? 'Hide History' : 'Order History'}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <ul className="admin-customer-history">
                      {customer.orders.map((ord) => {
                        const meta = getStatusMeta(ord.status, ord.orderType);
                        return (
                          <li key={ord.id} className="admin-customer-history-row">
                            <span className="admin-mono">{ord.id}</span>
                            <span>
                              {ord.orderType} • {ord.itemCount} items
                            </span>
                            <span className={`admin-badge tone-${meta.tone}`}>
                              {meta.label}
                            </span>
                            <span className="admin-price">₹{ord.total}</span>
                            <button
                              type="button"
                              className="admin-small-btn"
                              onClick={() => onSelectOrder(ord.id)}
                            >
                              Open
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
