import { useMemo, useState } from 'react';
import { useCrossTabSync } from '../../hooks/useCrossTabSync';
import {
  addMenuItem,
  deleteMenuItem,
  getMenuItems,
  MENU_STORAGE_KEY,
  toggleMenuItemAvailability,
  updateMenuItem,
} from '../../services/menuService';
import { getAllDemoOrders, updateDemoOrderStatus } from '../../services/orderService';
import {
  aggregateCustomersFromOrders,
  computeOrderOverview,
} from '../../utils/adminStats';
import { ORDERS_STORAGE_KEY } from '../../utils/orderUtils';
import AdminCustomers from './AdminCustomers';
import AdminMenu from './AdminMenu';
import AdminNotificationCenter from './AdminNotificationCenter';
import AdminOrders from './AdminOrders';
import AdminOverview from './AdminOverview';
import './AdminDashboard.css';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Order Management' },
  { id: 'menu', label: 'Menu Management' },
  { id: 'customers', label: 'Customers' },
];

export default function AdminDashboard({ onNavigateHome }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [orders, setOrders] = useState(() => getAllDemoOrders());
  const [menuItems, setMenuItems] = useState(() => getMenuItems());
  const [selectedOrderId, setSelectedOrderId] = useState(() => orders[0]?.id || null);

  useCrossTabSync([ORDERS_STORAGE_KEY, MENU_STORAGE_KEY], (changedKey) => {
    if (!changedKey || changedKey === ORDERS_STORAGE_KEY) {
      setOrders(getAllDemoOrders());
    }
    if (!changedKey || changedKey === MENU_STORAGE_KEY) {
      setMenuItems(getMenuItems());
    }
  });

  const overview = useMemo(() => computeOrderOverview(orders), [orders]);
  const customers = useMemo(() => aggregateCustomersFromOrders(orders), [orders]);

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    const updated = updateDemoOrderStatus(orderId, nextStatus);
    if (updated) {
      setOrders(getAllDemoOrders());
    }
  };

  const handleSelectOrderFromElsewhere = (orderId) => {
    setSelectedOrderId(orderId);
    setActiveTab('orders');
    setMobileNavOpen(false);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setMobileNavOpen(false);
  };

  const activeTabLabel =
    ADMIN_TABS.find((tab) => tab.id === activeTab)?.label || 'Overview';

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-brand">
          <span className="admin-brand-name">Al Noor Mandi</span>
          <span className="admin-brand-role">Owner Demo Console</span>
        </div>

        <nav className="admin-nav">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-nav-btn ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
            >
              <span>{tab.label}</span>
              {tab.id === 'orders' && overview.pendingOrders > 0 && (
                <span className="admin-nav-count">{overview.pendingOrders}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <a
            href="/"
            className="btn btn-outline admin-home-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
          >
            ← Back to Storefront
          </a>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              aria-expanded={mobileNavOpen}
              aria-label="Toggle admin navigation"
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              ☰
            </button>
            <div>
              <h1 className="admin-page-title">{activeTabLabel}</h1>
              <p className="admin-page-sub">
                Al Noor Mandi • Single-Restaurant Demo Management
              </p>
            </div>
          </div>

          <div className="admin-topbar-right">
            <AdminNotificationCenter onSelectOrder={handleSelectOrderFromElsewhere} />
            <a
              href="/"
              className="admin-topbar-home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
            >
              View Storefront
            </a>
          </div>
        </header>

        {mobileNavOpen && (
          <nav className="admin-mobile-nav" aria-label="Mobile admin navigation">
            {ADMIN_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`admin-nav-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        )}

        <div className="admin-content">
          <div className="admin-demo-notice" role="note">
            <strong>Demonstration Dashboard:</strong> All orders, revenue, and menu changes
            are stored locally in this browser (<code>localStorage</code>) and do not sync
            across devices or connect to a live backend.
          </div>

          {activeTab === 'overview' && (
            <AdminOverview
              overview={overview}
              onSelectOrder={handleSelectOrderFromElsewhere}
              onNavigateTab={handleTabChange}
            />
          )}

          {activeTab === 'orders' && (
            <AdminOrders
              orders={orders}
              selectedOrderId={selectedOrderId}
              onSelectOrder={setSelectedOrderId}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          )}

          {activeTab === 'menu' && (
            <AdminMenu
              menuItems={menuItems}
              onAddItem={(item) => setMenuItems(addMenuItem(item))}
              onUpdateItem={(id, updates) => setMenuItems(updateMenuItem(id, updates))}
              onToggleAvailability={(id) =>
                setMenuItems(toggleMenuItemAvailability(id))
              }
              onDeleteItem={(id) => setMenuItems(deleteMenuItem(id))}
            />
          )}

          {activeTab === 'customers' && (
            <AdminCustomers
              customers={customers}
              onSelectOrder={handleSelectOrderFromElsewhere}
            />
          )}
        </div>
      </div>
    </div>
  );
}
