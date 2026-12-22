import './OrderConfirmation.css';

export default function OrderConfirmation({ order, onTrackOrder, onStartNewOrder }) {
  const formattedTime = new Date(order.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <span className="confirmation-check" aria-hidden="true">
          ✓
        </span>
        <span className="confirmation-eyebrow">Demonstration Order Confirmed</span>
        <h3 className="confirmation-title">Thank you, {order.customerName}!</h3>
        <p className="confirmation-sub">
          Your demo order has been recorded locally. No real payment was charged.
        </p>
      </div>

      <div className="confirmation-id-card">
        <span className="confirmation-id-label">Demo Order ID</span>
        <strong className="confirmation-id-value">{order.id}</strong>
        <span className="confirmation-time">{formattedTime}</span>
      </div>

      <div className="confirmation-details">
        <div className="confirmation-row">
          <span>Mobile</span>
          <span>{order.mobile}</span>
        </div>
        <div className="confirmation-row">
          <span>Order Type</span>
          <span>{order.orderType}</span>
        </div>
        {order.deliveryAddress && (
          <div className="confirmation-row confirmation-row--stack">
            <span>Delivery Address</span>
            <span>{order.deliveryAddress}</span>
          </div>
        )}
        {order.tableNumber && (
          <div className="confirmation-row">
            <span>Table Number</span>
            <span>{order.tableNumber}</span>
          </div>
        )}
        {order.specialInstructions && (
          <div className="confirmation-row confirmation-row--stack">
            <span>Special Instructions</span>
            <span>{order.specialInstructions}</span>
          </div>
        )}
      </div>

      <div className="checkout-summary-box">
        <h4 className="checkout-section-title">Items Ordered</h4>
        <ul className="checkout-summary-items">
          {order.items.map((item) => (
            <li key={item.id} className="checkout-summary-item">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
        <div className="checkout-summary-totals">
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>
          <div className="cart-summary-row">
            <span>GST (5%)</span>
            <span>₹{order.tax}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span>₹{order.total}</span>
          </div>
        </div>
      </div>

      <div className="confirmation-actions">
        <button
          type="button"
          className="btn btn-primary confirmation-cta"
          onClick={() => onTrackOrder(order.id)}
        >
          Track Order
        </button>
        <button
          type="button"
          className="btn btn-outline confirmation-cta"
          onClick={onStartNewOrder}
        >
          Return to Menu &amp; Start New Order
        </button>
      </div>
    </div>
  );
}
