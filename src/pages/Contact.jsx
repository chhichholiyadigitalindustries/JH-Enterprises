import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Store } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import Button from '../components/common/Button';
import './Pages.css';

export default function Contact() {
  const { settings } = useStoreData();
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Get In Touch</span>
          <h1 className="page-header__title">Contact JH ENTERPRISES</h1>
          <p className="page-header__subtitle">
            Reach out for wholesale enquiries, product assortment questions, or general
            support. Placeholder fields below are ready to be replaced with verified
            business details.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="two-col-layout">
            <div className="panel-card">
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>
                Business Contact Placeholders
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Store size={18} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-navy)' }}>Business Name</strong>
                    <span>{settings.storeName || 'JH ENTERPRISES'}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-navy)' }}>Office / Warehouse Address</strong>
                    <span>{settings.contactAddress}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Phone size={18} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-navy)' }}>Phone / WhatsApp</strong>
                    <span>{settings.contactPhone}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Mail size={18} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-navy)' }}>Email Address</strong>
                    <span>{settings.contactEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-card">
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '14px' }}>
                Send a Message (Demo Form)
              </h2>
              {sent ? (
                <div style={{ padding: '20px', backgroundColor: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--color-success)', marginBottom: '6px' }}>
                    <CheckCircle2 size={18} />
                    Message Received (Frontend Demo)
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-navy)', marginBottom: '14px' }}>
                    No email was transmitted in this Phase 1 frontend demo.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setSent(false)}>
                    Send Another Note
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" htmlFor="cnt-name">Your Name</label>
                    <input id="cnt-name" className="form-input" required placeholder="Full name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cnt-email">Email</label>
                    <input id="cnt-email" type="email" className="form-input" required placeholder="you@example.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cnt-msg">Message</label>
                    <textarea id="cnt-msg" className="form-textarea" required placeholder="How can we help?" />
                  </div>
                  <Button type="submit" variant="primary" fullWidth>
                    Send Message (Demo)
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
