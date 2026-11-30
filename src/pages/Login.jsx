import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import './Pages.css';

export default function Login() {
  const [signedIn, setSignedIn] = useState(false);

  return (
    <section className="section">
      <div className="container">
        <div className="panel-card auth-shell">
          <span className="page-header__eyebrow">Customer Portal (Demo)</span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '8px' }}>
            Sign In to JH Enterprises
          </h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            Frontend authentication shell prepared for Phase 2 backend integration.
          </p>

          {signedIn ? (
            <div style={{ padding: '18px', backgroundColor: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--color-success)', marginBottom: '8px' }}>
                <CheckCircle2 size={18} />
                Demo Sign-In Preview
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-navy)', marginBottom: '14px' }}>
                No backend session is active in Phase 1. Continue to the account dashboard shell.
              </p>
              <Button to="/account" variant="primary" fullWidth>
                Open Account Dashboard
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
              }}
            >
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">Email Address</label>
                <input id="login-email" type="email" className="form-input" required placeholder="name@business.com" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="login-pass">Password</label>
                <input id="login-pass" type="password" className="form-input" required placeholder="••••••••" />
              </div>
              <Button type="submit" variant="primary" fullWidth>
                Sign In (Demo)
              </Button>
              <p style={{ marginTop: '16px', textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                New dealer or buyer?{' '}
                <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  Create an account
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
