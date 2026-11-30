import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import Button from '../components/common/Button';
import ProductImage from '../components/common/ProductImage';
import './Pages.css';

export default function Cart() {
  const {
    items,
    itemCount,
    subtotal,
    discountAmount,
    shippingFee,
    grandTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { settings } = useStoreData();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.ok) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError(res.error);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Shopping Bag</span>
          <h1 className="page-header__title">Your Cart ({itemCount})</h1>
          <p className="page-header__subtitle">
            Frontend demo cart persisted in local browser storage.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {items.length === 0 ? (
            <div className="panel-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
              <ShoppingBag size={36} strokeWidth={1.5} style={{ margin: '0 auto 14px', color: 'var(--color-text-muted)' }} />
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>
                Your cart is currently empty
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '22px' }}>
                Add mobile accessories from the catalogue to preview cart totals and checkout.
              </p>
              <Button to="/shop" variant="primary">
                Browse Catalogue
              </Button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="panel-card">
                {items.map((item) => (
                  <div className="cart-item" key={`${item.id}-${item.variant}`}>
                    <Link to={`/product/${item.id}`} className="cart-item__img">
                      <ProductImage src={item.images?.[0]} alt={item.name} />
                    </Link>

                    <div>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                        {item.category}{item.variant ? ` • ${item.variant}` : ''}
                      </span>
                      <Link
                        to={`/product/${item.id}`}
                        style={{ display: 'block', fontWeight: 700, color: 'var(--color-navy)', margin: '2px 0 4px' }}
                      >
                        {item.name}
                      </Link>
                      <span className="tabular-nums" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                        {formatINR(item.price)} each
                      </span>
                    </div>

                    <div className="cart-item__controls" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="tabular-nums" style={{ minWidth: '82px', textAlign: 'right', fontWeight: 700, color: 'var(--color-navy)' }}>
                        {formatINR(item.lineTotal)}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.variant)}
                        style={{ color: 'var(--color-text-muted)', padding: '6px' }}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}

                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <Button to="/shop" variant="outline" size="sm">
                    Continue Shopping
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearCart}>
                    Clear Cart
                  </Button>
                </div>
              </div>

              <div className="panel-card">
                <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '14px' }}>
                  Order Summary (Demo)
                </h2>

                <form onSubmit={handleApplyCoupon} style={{ marginBottom: '16px' }}>
                  <label className="form-label" htmlFor="cart-coupon" style={{ display: 'block', marginBottom: '6px' }}>
                    Promo / Demo Coupon Code
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      id="cart-coupon"
                      className="shop-input"
                      style={{ height: '38px' }}
                      placeholder="e.g. JHWELCOME10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    />
                    <Button type="submit" variant="outline" size="sm" style={{ height: '38px' }}>
                      Apply
                    </Button>
                  </div>
                  {couponError && (
                    <p style={{ fontSize: '12px', color: 'var(--color-danger)', marginTop: '6px' }}>
                      {couponError}
                    </p>
                  )}
                  {appliedCoupon && (
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '6px 10px',
                        borderRadius: 'var(--radius-xs)',
                        backgroundColor: 'var(--color-success-bg)',
                        color: 'var(--color-success)',
                        fontSize: '12px',
                        fontWeight: 600,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Tag size={13} /> {appliedCoupon.code} applied
                      </span>
                      <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
                        <X size={13} />
                      </button>
                    </div>
                  )}
                </form>

                <div className="summary-row tabular-nums">
                  <span>Items ({itemCount})</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="summary-row tabular-nums" style={{ color: 'var(--color-success)' }}>
                    <span>Demo Discount</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="summary-row tabular-nums">
                  <span>Demo Shipping (Free ≥ {formatINR(settings.freeShippingThreshold ?? 1999)})</span>
                  <span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span>
                </div>
                <div className="summary-row summary-row--total tabular-nums">
                  <span>Demo Total</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Button to="/checkout" variant="primary" fullWidth>
                    Proceed to Checkout Demo
                    <ArrowRight size={16} />
                  </Button>
                  <Button to="/wholesale" variant="outline" fullWidth>
                    Request Bulk Pricing Instead
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
