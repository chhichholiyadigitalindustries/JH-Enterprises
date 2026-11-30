import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import './Pages.css';

export default function Register() {
  const [registered, setRegistered] = useState(false);

  return (
    <section className="section">
      <div className="container">
        <div className="panel-card auth-shell">
          <span className="page-header__eyebrow">Trade &amp; Retail Registration</span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '8px' }}>
            Create Your Account
          </h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            Register for retail purchases or wholesale dealer onboarding (Demo UI).
          </p>

          {registered ? (
            <div style={{ padding: '18px', backgroundColor: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--color-success)', marginBottom: '8px' }}>
                <CheckCircle2 size={18} />
                Demo Registration Submitted
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-navy)', marginBottom: '14px' }}>
                Account persistence and verification will connect in the backend phase.
              </p>
              <Button to="/account" variant="primary" fullWidth>
                Go to Account Dashboard
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRegistered(true);
              }}
            >
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Full Name</label>
                <input id="reg-name" className="form-input" required placeholder="Your name" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-biz">Store / Business Name (Optional)</label>
                <input id="reg-biz" className="form-input" placeholder="For wholesale buyers" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">Email Address</label>
                <input id="reg-email" type="email" className="form-input" required placeholder="name@business.com" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-pass">Password</label>
                <input id="reg-pass" type="password" className="form-input" required placeholder="Create password" />
              </div>
              <Button type="submit" variant="primary" fullWidth>
                Register Account (Demo)
              </Button>
              <p style={{ marginTop: '16px', textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                Already registered?{' '}
                <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
