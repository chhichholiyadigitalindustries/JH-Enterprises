import { useState } from 'react';
import { CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import Button from '../components/common/Button';
import './Pages.css';

export default function Checkout() {
  const { items, subtotal, discountAmount, shippingFee, grandTotal, clearCart } = useCart();
  const { settings } = useStoreData();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pin: '',
    paymentMethod: 'upi',
  });
  const [errors, setErrors] = useState({});

  const paymentOptions = [
    settings.paymentMethods?.upiDemo && { id: 'upi', label: 'UPI Payment (Demo UI)' },
    settings.paymentMethods?.cardsDemo && { id: 'card', label: 'Credit / Debit Card (Demo UI)' },
    settings.paymentMethods?.codDemo && { id: 'cod', label: 'Cash on Delivery (Demo UI)' },
    settings.paymentMethods?.wholesaleInvoiceDemo && { id: 'invoice', label: 'Wholesale Trade Invoice (Demo UI)' },
  ].filter(Boolean);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name or business name.';
    if (!/^[0-9+\s()-]{7,18}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number (7+ digits).';
    if (form.address.trim().length < 6)
      next.address = 'Enter a complete street/landmark address.';
    if (form.city.trim().length < 2) next.city = 'Enter city name.';
    if (!/^\d{6}$/.test(form.pin.trim())) next.pin = 'Enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;
    setSubmitted(true);
    clearCart();
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Checkout Preview</span>
          <h1 className="page-header__title">Frontend Checkout Demo</h1>
          <p className="page-header__subtitle">
            UI preview only — no live payment gateway or real order processing is connected.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="demo-banner">
            <ShieldAlert size={16} color="var(--color-primary)" />
            <span>
              Demo Mode Only: Submitting this form simulates checkout locally without
              processing payments or storing real customer records.
            </span>
          </div>

          {submitted ? (
            <div className="panel-card" style={{ maxWidth: '580px', marginInline: 'auto', textAlign: 'center', padding: '44px 28px' }}>
              <CheckCircle2 size={42} color="var(--color-success)" style={{ margin: '0 auto 14px' }} />
              <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '8px' }}>
                Demo Order Preview Confirmed
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '22px' }}>
                Your frontend demo cart has been cleared. Real payment and order
                dispatch workflows will be integrated in a later development phase.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <Button to="/shop" variant="primary">
                  Continue Exploring
                </Button>
                <Button to="/" variant="outline">
                  Return Home
                </Button>
              </div>
            </div>
          ) : (
            <div className="cart-layout">
              <form className="panel-card" onSubmit={handleSubmit} noValidate>
                <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '16px' }}>
                  Billing &amp; Delivery Details (Demo Form)
                </h2>
                <div className="two-col-layout" style={{ gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-name">Full / Business Name *</label>
                    <input
                      id="chk-name"
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Demo Retail Store"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-phone">Phone Number *</label>
                    <input
                      id="chk-phone"
                      className="form-input"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit contact number"
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="chk-address">Delivery Address *</label>
                  <input
                    id="chk-address"
                    className="form-input"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Street, landmark, area"
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </div>

                <div className="two-col-layout" style={{ gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-city">City *</label>
                    <input
                      id="chk-city"
                      className="form-input"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="City"
                    />
                    {errors.city && <span className="form-error">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-pin">PIN Code *</label>
                    <input
                      id="chk-pin"
                      className="form-input"
                      value={form.pin}
                      onChange={(e) => setForm({ ...form, pin: e.target.value })}
                      placeholder="6-digit PIN"
                      maxLength={6}
                    />
                    {errors.pin && <span className="form-error">{errors.pin}</span>}
                  </div>
                </div>

                {paymentOptions.length > 0 && (
                  <div className="form-group">
                    <span className="form-label">Demo Payment Method</span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '8px', marginTop: '4px' }}>
                      {paymentOptions.map((opt) => (
                        <label
                          key={opt.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-sm)',
                            border: `1px solid ${
                              form.paymentMethod === opt.id
                                ? 'var(--color-primary)'
                                : 'var(--color-border)'
                            }`,
                            backgroundColor:
                              form.paymentMethod === opt.id ? '#EFF6FF' : 'var(--color-surface)',
                            fontSize: 'var(--text-xs)',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={form.paymentMethod === opt.id}
                            onChange={() => setForm({ ...form, paymentMethod: opt.id })}
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" fullWidth disabled={items.length === 0}>
                  Simulate Demo Order Submission
                </Button>
              </form>

              <div className="panel-card">
                <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '14px' }}>
                  Items in Bag ({items.length})
                </h2>
                {items.length === 0 ? (
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                    <p style={{ marginBottom: '12px' }}>No items in cart.</p>
                    <Button to="/shop" variant="outline" size="sm">
                      Add Products
                    </Button>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                      {items.map((item) => (
                        <div key={`${item.id}-${item.variant}`} className="summary-row tabular-nums" style={{ paddingBlock: '4px' }}>
                          <span>
                            {item.name}
                            {item.variant ? ` (${item.variant})` : ''} × {item.quantity}
                          </span>
                          <span style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
                            {formatINR(item.lineTotal)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="summary-row tabular-nums">
                      <span>Subtotal</span>
                      <span>{formatINR(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="summary-row tabular-nums" style={{ color: 'var(--color-success)' }}>
                        <span>Coupon Discount</span>
                        <span>-{formatINR(discountAmount)}</span>
                      </div>
                    )}
                    <div className="summary-row tabular-nums">
                      <span>Demo Shipping</span>
                      <span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span>
                    </div>
                    <div className="summary-row summary-row--total tabular-nums">
                      <span>Demo Total</span>
                      <span>{formatINR(grandTotal)}</span>
                    </div>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '10px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <Info size={13} /> Sample demo pricing shown.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
