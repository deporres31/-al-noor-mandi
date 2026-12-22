import { useEffect, useRef, useState } from 'react';
import { useCrossTabSync } from '../hooks/useCrossTabSync';
import {
  clearCustomerNotifications,
  CUSTOMER_NOTIFICATIONS_KEY,
  getCustomerNotifications,
  markAllCustomerNotificationsRead,
  markCustomerNotificationRead,
} from '../services/notificationService';
import { formatOrderTimestamp } from '../utils/orderStatus';
import './CustomerNotifications.css';

export default function CustomerNotifications({ onTrackOrder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() =>
    getCustomerNotifications()
  );
  const containerRef = useRef(null);

  useCrossTabSync([CUSTOMER_NOTIFICATIONS_KEY], () => {
    setNotifications(getCustomerNotifications());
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

  const handleTrackFromNotif = (notif) => {
    setNotifications(markCustomerNotificationRead(notif.id));
    setIsOpen(false);
    if (notif.orderId) {
      onTrackOrder?.(notif.orderId);
    }
  };

  return (
    <div className="notif-wrap" ref={containerRef}>
      <button
        type="button"
        className="notif-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={`Order notifications, ${unreadCount} unread`}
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
          aria-label="Customer order notifications"
        >
          <div className="notif-panel-header">
            <div>
              <h3 className="notif-panel-title">Order Updates</h3>
              <p className="notif-panel-sub">Demo browser notifications</p>
            </div>
            {notifications.length > 0 && (
              <div className="notif-panel-actions">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="notif-text-btn"
                    onClick={() =>
                      setNotifications(markAllCustomerNotificationsRead())
                    }
                  >
                    Mark all read
                  </button>
                )}
                <button
                  type="button"
                  className="notif-text-btn notif-text-btn--muted"
                  onClick={() => setNotifications(clearCustomerNotifications())}
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="notif-empty">
              No order notifications yet. Place a demo order to receive live status
              updates here.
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
                        onClick={() => handleTrackFromNotif(notif)}
                      >
                        Track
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
