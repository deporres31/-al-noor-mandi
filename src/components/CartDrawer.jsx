import { useEffect, useState } from 'react';
import { useCart } from '../context/useCart';
import { createDemoOrderRecord } from '../services/orderService';
import { generateDemoOrderId } from '../utils/orderUtils';
import CheckoutForm from './CheckoutForm';
import OrderConfirmation from './OrderConfirmation';
import './CartDrawer.css';

export default function CartDrawer({ onOrderPlaced, onTrackOrder }) {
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

  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'confirmation'
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const activeStep =
    step === 'checkout' && items.length === 0 ? 'cart' : step;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const handleClose = () => {
    if (activeStep === 'confirmation') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    closeCart();
  };

  const handleProceedToCheckout = () => {
    if (items.length === 0) return;
    setStep('checkout');
  };

  const handleSubmitOrder = (customerDetails) => {
    if (items.length === 0) return;

    const order = {
      id: generateDemoOrderId(),
      createdAt: new Date().toISOString(),
      ...customerDetails,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      tax,
      total,
      isDemo: true,
    };

    const savedOrder = createDemoOrderRecord(order);
    clearCart();
    setConfirmedOrder(savedOrder);
    setStep('confirmation');
    onOrderPlaced?.(savedOrder);
  };

  const handleTrackFromConfirmation = (orderId) => {
    setStep('cart');
    setConfirmedOrder(null);
    closeCart();
    onTrackOrder?.(orderId);
  };

  const handleStartNewOrder = () => {
    setStep('cart');
    setConfirmedOrder(null);
    closeCart();
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isCartOpen) return null;

  const headerTitle =
    activeStep === 'checkout'
      ? 'Demo Checkout'
      : activeStep === 'confirmation'
        ? 'Order Confirmed'
        : 'Your Order';

  const headerSub =
    activeStep === 'checkout'
      ? 'Complete your details below'
      : activeStep === 'confirmation'
        ? `Order ${confirmedOrder?.id || ''}`
        : itemCount === 0
          ? 'Your platter is empty'
          : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} selected`;

  return (
    <div
      className="cart-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="cart-backdrop" onClick={handleClose} aria-hidden="true" />

      <aside className="cart-drawer">
        <div className="cart-header">
          <div>
            <h2 id="cart-drawer-title" className="cart-title">
              {headerTitle}
            </h2>
            <p className="cart-count-sub">{headerSub}</p>
          </div>
          <button
            type="button"
            className="cart-close"
            onClick={handleClose}
            aria-label="Close shopping cart"
          >
            ✕
          </button>
        </div>

        <div className="cart-body">
          {activeStep === 'confirmation' && confirmedOrder ? (
            <OrderConfirmation
              order={confirmedOrder}
              onTrackOrder={handleTrackFromConfirmation}
              onStartNewOrder={handleStartNewOrder}
            />
          ) : activeStep === 'checkout' ? (
            <CheckoutForm
              items={items}
              subtotal={subtotal}
              tax={tax}
              total={total}
              onBackToCart={() => setStep('cart')}
              onSubmitOrder={handleSubmitOrder}
            />
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">
                🍽️
              </span>
              <p>Add aromatic Mandi platters, charcoal Alfaham, or starters from the menu.</p>
              <a href="#menu" className="btn btn-primary" onClick={handleClose}>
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

        {activeStep === 'cart' && items.length > 0 && (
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

            <button
              type="button"
              className="btn btn-primary cart-checkout-btn"
              onClick={handleProceedToCheckout}
            >
              Proceed to Checkout
            </button>

            <button type="button" className="cart-clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
