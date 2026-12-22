import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/siteData';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    tax,
    total,
    itemCount,
  } = useCart();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello *${RESTAURANT_INFO.name}*, I would like to place an order:`,
      '',
      ...items.map(
        (item) => `• ${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`
      ),
      '',
      `Subtotal: ₹${subtotal}`,
      `GST (5%): ₹${tax}`,
      `*Total: ₹${total}*`,
      '',
      'Please confirm availability and preparation time.',
    ];
    const encoded = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <div className="cart-backdrop" onClick={closeCart} aria-hidden="true" />

      <aside className="cart-drawer">
        <div className="cart-header">
          <div>
            <h2 id="cart-drawer-title" className="cart-title">
              Your Order
            </h2>
            <p className="cart-count-sub">
              {itemCount === 0
                ? 'Your platter is empty'
                : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} selected`}
            </p>
          </div>
          <button
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label="Close shopping cart"
          >
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">
                🍽️
              </span>
              <p>Add aromatic Mandi platters, charcoal Alfaham, or starters from the menu.</p>
              <a href="#menu" className="btn btn-primary" onClick={closeCart}>
                Browse Menu
              </a>
            </div>
          ) : (
            <ul className="cart-items">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="cart-item-unit">₹{item.price} each</p>
                    <div className="cart-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>
                      <span className="cart-item-total">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="cart-summary-row">
                <span>GST (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              Order via WhatsApp
            </a>

            <button type="button" className="cart-clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
