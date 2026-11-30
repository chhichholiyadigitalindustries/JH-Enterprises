import { useState } from 'react';
import { CheckCircle2, Info, PackageCheck } from 'lucide-react';
import { formatINR } from '../data/products';
import { useStoreData } from '../context/StoreDataContext';
import Button from '../components/common/Button';
import './Pages.css';

export default function Wholesale() {
  const { storefrontProducts } = useStoreData();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">B2B &amp; Bulk Supply</span>
          <h1 className="page-header__title">Wholesale &amp; Dealer Desk</h1>
          <p className="page-header__subtitle">
            Explore wholesale-ready mobile accessory SKUs, sample minimum order
            quantities, and submit a bulk requirement enquiry.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="demo-banner">
            <Info size={16} color="var(--color-primary)" />
            <span>
              Sample Wholesale Sheet: Unit rates and MOQ quantities below are
              illustrative demo figures for Phase 1 UI preview.
            </span>
          </div>

          <div className="two-col-layout">
            <div className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <PackageCheck size={20} color="var(--color-primary)" />
                <h2 style={{ fontSize: 'var(--text-xl)' }}>Sample Wholesale Rate Reference</h2>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '18px' }}>
                A preview of retail vs. illustrative bulk pricing across key JH
                ENTERPRISES product lines.
              </p>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-muted)', fontSize: '12px' }}>
                      <th style={{ padding: '10px 8px' }}>Product</th>
                      <th style={{ padding: '10px 8px' }}>MOQ</th>
                      <th style={{ padding: '10px 8px', textAlign: 'right' }}>Retail (Demo)</th>
                      <th style={{ padding: '10px 8px', textAlign: 'right' }}>Bulk (Demo)</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {storefrontProducts.slice(0, 8).map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '11px 8px', fontWeight: 600, color: 'var(--color-navy)' }}>
                          {p.name}
                        </td>
                        <td style={{ padding: '11px 8px', color: 'var(--color-text-secondary)' }}>
                          {p.minimumOrderQuantity} pcs
                        </td>
                        <td style={{ padding: '11px 8px', textAlign: 'right', color: 'var(--color-text-muted)' }}>
                          {formatINR(p.price)}
                        </td>
                        <td style={{ padding: '11px 8px', textAlign: 'right', fontWeight: 700, color: 'var(--color-primary)' }}>
                          {formatINR(p.wholesalePrice)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel-card">
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>
                Submit Wholesale Enquiry
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
                Frontend demo enquiry form — share your store requirements for bulk
                catalogues.
              </p>

              {submitted ? (
                <div style={{ padding: '24px', backgroundColor: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)', color: 'var(--color-success)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px' }}>
                    <CheckCircle2 size={18} />
                    Wholesale Enquiry Recorded (Demo Mode)
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-navy)' }}>
                    Thank you. In the full platform, this enquiry routes to the JH
                    ENTERPRISES wholesale desk.
                  </p>
                  <div style={{ marginTop: '14px' }}>
                    <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ws-biz">Business / Shop Name</label>
                    <input id="ws-biz" className="form-input" required placeholder="e.g. City Mobile World" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ws-contact">Contact Person</label>
                    <input id="ws-contact" className="form-input" required placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ws-city">City &amp; State</label>
                    <input id="ws-city" className="form-input" required placeholder="e.g. Pune, Maharashtra" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ws-notes">Categories &amp; Quantity Notes</label>
                    <textarea
                      id="ws-notes"
                      className="form-textarea"
                      required
                      placeholder="Specify accessory categories, models, or estimated MOQ..."
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    Send Wholesale Enquiry (Demo)
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
