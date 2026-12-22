import { useState } from 'react';
import { ORDER_TYPES, validateCheckoutForm } from '../utils/orderUtils';
import './CheckoutForm.css';

const INITIAL_FORM = {
  customerName: '',
  mobile: '',
  orderType: 'Delivery',
  deliveryAddress: '',
  tableNumber: '',
  specialInstructions: '',
};

export default function CheckoutForm({
  items,
  subtotal,
  tax,
  total,
  onBackToCart,
  onSubmitOrder,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (submitAttempted) {
      const validation = validateCheckoutForm(updated);
      setErrors(validation.errors);
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleOrderTypeChange = (type) => {
    const updated = { ...formData, orderType: type };
    setFormData(updated);
    if (submitAttempted) {
      const validation = validateCheckoutForm(updated);
      setErrors(validation.errors);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitAttempted(true);
    const validation = validateCheckoutForm(formData);
    setErrors(validation.errors);

    if (!validation.isValid) return;

    onSubmitOrder({
      customerName: formData.customerName.trim(),
      mobile: validation.normalizedMobile,
      orderType: formData.orderType,
      deliveryAddress:
        formData.orderType === 'Delivery' ? formData.deliveryAddress.trim() : '',
      tableNumber:
        formData.orderType === 'Dine-in' ? formData.tableNumber.trim() : '',
      specialInstructions: formData.specialInstructions.trim(),
    });
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit} noValidate>
      <div className="checkout-demo-banner" role="note">
        <strong>Demo Checkout:</strong> Portfolio demonstration only. No real payment is
        processed and no data is sent externally.
      </div>

      <div className="checkout-section">
        <h3 className="checkout-section-title">Customer Details</h3>

        <div className="form-field">
          <label htmlFor="checkout-name" className="form-label">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="checkout-name"
            type="text"
            className={`form-input ${errors.customerName ? 'form-input--error' : ''}`}
            placeholder="e.g., Amina Rahman"
            value={formData.customerName}
            onChange={(e) => handleChange('customerName', e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? 'err-customer-name' : undefined}
          />
          {errors.customerName && (
            <p id="err-customer-name" className="form-error" role="alert">
              {errors.customerName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="checkout-mobile" className="form-label">
            Indian Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="checkout-mobile"
            type="tel"
            inputMode="tel"
            className={`form-input ${errors.mobile ? 'form-input--error' : ''}`}
            placeholder="e.g., 9876543210 or +91 98765 43210"
            value={formData.mobile}
            onChange={(e) => handleChange('mobile', e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'err-mobile' : undefined}
          />
          {errors.mobile && (
            <p id="err-mobile" className="form-error" role="alert">
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div className="checkout-section">
        <span id="order-type-label" className="form-label">
          Order Type <span aria-hidden="true">*</span>
        </span>
        <div
          className="order-type-group"
          role="radiogroup"
          aria-labelledby="order-type-label"
        >
          {ORDER_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              role="radio"
              aria-checked={formData.orderType === type}
              className={`order-type-btn ${
                formData.orderType === type ? 'order-type-btn--active' : ''
              }`}
              onClick={() => handleOrderTypeChange(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {formData.orderType === 'Delivery' && (
          <div className="form-field">
            <label htmlFor="checkout-address" className="form-label">
              Delivery Address <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              className={`form-input form-textarea ${
                errors.deliveryAddress ? 'form-input--error' : ''
              }`}
              placeholder="House/Flat no., street, landmark, city..."
              value={formData.deliveryAddress}
              onChange={(e) => handleChange('deliveryAddress', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.deliveryAddress)}
              aria-describedby={errors.deliveryAddress ? 'err-address' : undefined}
            />
            {errors.deliveryAddress && (
              <p id="err-address" className="form-error" role="alert">
                {errors.deliveryAddress}
              </p>
            )}
          </div>
        )}

        {formData.orderType === 'Dine-in' && (
          <div className="form-field">
            <label htmlFor="checkout-table" className="form-label">
              Table Number <span aria-hidden="true">*</span>
            </label>
            <input
              id="checkout-table"
              type="text"
              className={`form-input ${errors.tableNumber ? 'form-input--error' : ''}`}
              placeholder="e.g., Table 07 or Majlis 2"
              value={formData.tableNumber}
              onChange={(e) => handleChange('tableNumber', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.tableNumber)}
              aria-describedby={errors.tableNumber ? 'err-table' : undefined}
            />
            {errors.tableNumber && (
              <p id="err-table" className="form-error" role="alert">
                {errors.tableNumber}
              </p>
            )}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="checkout-notes" className="form-label">
            Special Instructions <span className="form-optional">(Optional)</span>
          </label>
          <textarea
            id="checkout-notes"
            rows={2}
            className="form-input form-textarea"
            placeholder="Extra garlic toum, less spicy, cutlery request..."
            value={formData.specialInstructions}
            onChange={(e) => handleChange('specialInstructions', e.target.value)}
          />
        </div>
      </div>

      <div className="checkout-summary-box" aria-label="Order summary">
        <h3 className="checkout-section-title">Order Summary</h3>
        <ul className="checkout-summary-items">
          {items.map((item) => (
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
      </div>

      <div className="checkout-actions">
        <button
          type="submit"
          className="btn btn-primary checkout-submit-btn"
          disabled={items.length === 0}
        >
          Place Demo Order • ₹{total}
        </button>
        <button type="button" className="btn btn-outline checkout-back-btn" onClick={onBackToCart}>
          Back to Cart
        </button>
      </div>
    </form>
  );
}
