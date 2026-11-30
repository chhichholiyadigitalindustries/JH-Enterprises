import { useEffect, useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Button from '../../components/common/Button';

export default function AdminSettings() {
  const { settings, updateSettings, resetDemoData } = useStoreData();
  const [form, setForm] = useState(settings);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Store Settings</h1>
          <p className="admin-page-head__sub">
            Editable frontend demo configuration — store identity, contacts, shipping, payment toggles, and homepage promo banner.
          </p>
        </div>

        <div className="admin-page-head__actions">
          <Button variant="outline" size="sm" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={14} /> Reset Demo Data
          </Button>
          <Button type="submit" form="settings-form" variant="primary" size="sm">
            <Save size={14} /> Save Settings
          </Button>
        </div>
      </div>

      <form id="settings-form" onSubmit={handleSave}>
        <div className="admin-equal-col">
          <div className="admin-card">
            <h2 className="admin-card__title" style={{ marginBottom: '16px' }}>
              Store Brand &amp; Contact Placeholders
            </h2>

            <div className="form-group">
              <label className="form-label" htmlFor="st-name">Store Name</label>
              <input
                id="st-name"
                className="form-input"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="st-logo">Navbar Wordmark Text</label>
              <input
                id="st-logo"
                className="form-input"
                value={form.storeLogoText}
                onChange={(e) => setForm({ ...form, storeLogoText: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="st-phone">Contact Phone Placeholder</label>
              <input
                id="st-phone"
                className="form-input"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="st-email">Contact Email Placeholder</label>
              <input
                id="st-email"
                className="form-input"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="st-addr">Address Placeholder</label>
              <input
                id="st-addr"
                className="form-input"
                value={form.contactAddress}
                onChange={(e) => setForm({ ...form, contactAddress: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="admin-card">
              <h2 className="admin-card__title" style={{ marginBottom: '16px' }}>
                Currency, Shipping &amp; Payment UI (Demo)
              </h2>

              <div className="two-col-layout" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="st-curr">Currency</label>
                  <input id="st-curr" className="form-input" value="INR (₹)" disabled />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="st-ship-fee">Base Shipping Fee (INR)</label>
                  <input
                    id="st-ship-fee"
                    type="number"
                    className="form-input"
                    value={form.shippingBaseFee}
                    onChange={(e) =>
                      setForm({ ...form, shippingBaseFee: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="st-free-ship">Free Shipping Threshold (INR)</label>
                <input
                  id="st-free-ship"
                  type="number"
                  className="form-input"
                  value={form.freeShippingThreshold}
                  onChange={(e) =>
                    setForm({ ...form, freeShippingThreshold: Number(e.target.value) })
                  }
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: 'var(--text-sm)' }}>
                {[
                  ['upiDemo', 'UPI Checkout UI (Demo)'],
                  ['cardsDemo', 'Cards Checkout UI (Demo)'],
                  ['codDemo', 'Cash on Delivery UI (Demo)'],
                  ['wholesaleInvoiceDemo', 'Wholesale Invoice (Demo)'],
                ].map(([key, label]) => (
                  <label
                    key={key}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(form.paymentMethods?.[key])}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          paymentMethods: {
                            ...form.paymentMethods,
                            [key]: e.target.checked,
                          },
                        })
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="admin-card">
              <h2 className="admin-card__title" style={{ marginBottom: '14px' }}>
                Homepage Promotional Banner (Syncs Live)
              </h2>

              <div className="form-group">
                <label className="form-label" htmlFor="promo-title">Banner Headline</label>
                <input
                  id="promo-title"
                  className="form-input"
                  value={form.promoBanner?.title || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      promoBanner: { ...form.promoBanner, title: e.target.value },
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="promo-desc">Banner Description</label>
                <textarea
                  id="promo-desc"
                  className="form-textarea"
                  style={{ minHeight: '80px' }}
                  value={form.promoBanner?.description || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      promoBanner: { ...form.promoBanner, description: e.target.value },
                    })
                  }
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="promo-cta">Button Label</label>
                <input
                  id="promo-cta"
                  className="form-input"
                  value={form.promoBanner?.ctaText || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      promoBanner: { ...form.promoBanner, ctaText: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </form>

      <ConfirmDialog
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemoData();
        }}
        title="Reset All Demo Data"
        message="Restore default demo products, categories, orders, dealers, coupons, and store settings?"
        confirmLabel="Reset Demo Data"
      />
    </div>
  );
}
