import { useEffect, useRef, useState } from 'react';
import { useCrossTabSync } from '../../hooks/useCrossTabSync';
import {
  ADMIN_NOTIFICATIONS_KEY,
  clearAdminNotifications,
  getAdminNotifications,
  markAdminNotificationRead,
  markAllAdminNotificationsRead,
} from '../../services/notificationService';
import { formatOrderTimestamp } from '../../utils/orderStatus';
import '../CustomerNotifications.css';

export default function AdminNotificationCenter({ onSelectOrder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() =>
    getAdminNotifications()
  );
  const containerRef = useRef(null);

  useCrossTabSync([ADMIN_NOTIFICATIONS_KEY], () => {
    setNotifications(getAdminNotifications());
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    const onClickOutside = (e) => {
      if (
        isOpen &&
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [isOpen]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleOpenOrder = (notif) => {
    setNotifications(markAdminNotificationRead(notif.id));
    setIsOpen(false);
    if (notif.orderId) {
      onSelectOrder?.(notif.orderId);
    }
  };

  return (
    <div className="notif-wrap" ref={containerRef}>
      <button
        type="button"
        className="notif-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={`Admin notification centre, ${unreadCount} unread`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 17a2.5 2.5 0 0 0 5 0" strokeLinecap="round" />
        </svg>
        {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
      </button>

      {isOpen && (
        <div
          className="notif-panel"
          role="dialog"
          aria-label="Admin notification centre"
        >
          <div className="notif-panel-header">
            <div>
              <h3 className="notif-panel-title">Admin Alerts</h3>
              <p className="notif-panel-sub">Synced across browser tabs</p>
            </div>
            {notifications.length > 0 && (
              <div className="notif-panel-actions">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="notif-text-btn"
                    onClick={() =>
                      setNotifications(markAllAdminNotificationsRead())
                    }
                  >
                    Mark all read
                  </button>
                )}
                <button
                  type="button"
                  className="notif-text-btn notif-text-btn--muted"
                  onClick={() => setNotifications(clearAdminNotifications())}
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="notif-empty">
              No admin alerts yet. New customer orders and cancellations appear here
              automatically.
            </p>
          ) : (
            <ul className="notif-list">
              {notifications.map((notif) => (
                <li
                  key={notif.id}
                  className={`notif-item ${notif.read ? 'is-read' : 'is-unread'}`}
                >
                  <div className="notif-item-top">
                    <strong>{notif.title}</strong>
                    {!notif.read && <span className="notif-unread-dot" aria-hidden="true" />}
                  </div>
                  <p className="notif-item-msg">{notif.message}</p>
                  <div className="notif-item-footer">
                    <span className="notif-item-time">
                      {formatOrderTimestamp(notif.createdAt)}
                    </span>
                    {notif.orderId && (
                      <button
                        type="button"
                        className="notif-track-btn"
                        onClick={() => handleOpenOrder(notif)}
                      >
                        Open Order
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
