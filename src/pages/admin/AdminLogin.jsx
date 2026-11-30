import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, KeyRound, ShieldAlert } from 'lucide-react';
import jhLogo from '../../assets/images/jh-enterprises-logo.png';
import { useStoreData } from '../../context/StoreDataContext';
import Button from '../../components/common/Button';
import '../Pages.css';

export default function AdminLogin() {
  const { adminAuth, loginAdmin } = useStoreData();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (adminAuth?.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleFillDemo = () => {
    setEmail('admin@jhenterprises.demo');
    setPassword('JHDemo@2026');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(email, password);
    if (res.ok) {
      navigate('/admin');
    } else {
      setError(res.error);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#101828',
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.18), transparent 55%)',
        display: 'grid',
        placeItems: 'center',
        padding: '28px 16px',
      }}
    >
      <motion.div
        style={{ width: '100%', maxWidth: '450px' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          style={{
            marginBottom: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#CBD5E1',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={15} /> Return to Storefront
          </Link>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#93C5FD',
            }}
          >
            Demo Admin Access
          </span>
        </div>

        <div
          className="panel-card"
          style={{
            padding: '32px',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.32)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div
              style={{
                display: 'inline-flex',
                padding: '10px 18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-border)',
                marginBottom: '14px',
              }}
            >
              <img
                src={jhLogo}
                alt="JH ENTERPRISES"
                style={{
                  height: '66px',
                  width: 'auto',
                  maxWidth: '210px',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>
              Admin Portal Sign In
            </h1>
            <p
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--color-text-muted)',
                marginTop: '4px',
              }}
            >
              Frontend Operations Demo Console (Not production authentication)
            </p>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: '#EFF6FF',
              border: '1px solid rgba(37, 99, 235, 0.22)',
              marginBottom: '20px',
              fontSize: 'var(--text-xs)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: 700,
                color: 'var(--color-primary)',
                marginBottom: '6px',
              }}
            >
              <ShieldAlert size={14} />
              DEMO-ONLY CREDENTIALS
            </div>
            <div style={{ color: 'var(--color-navy)', lineHeight: 1.6 }}>
              <div>
                Email: <code>admin@jhenterprises.demo</code>
              </div>
              <div>
                Password: <code>JHDemo@2026</code>
              </div>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              style={{
                marginTop: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: 600,
                color: 'var(--color-primary)',
                fontSize: '12px',
              }}
            >
              <KeyRound size={13} /> Use Demo Credentials
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                className="form-input"
                required
                placeholder="admin@jhenterprises.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  style={{ paddingRight: '42px' }}
                  required
                  placeholder="Enter demo password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '30px',
                    height: '30px',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--color-text-muted)',
                    borderRadius: 'var(--radius-xs)',
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                style={{
                  color: 'var(--color-danger)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  marginBottom: '14px',
                }}
              >
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Sign In to Admin Dashboard
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
