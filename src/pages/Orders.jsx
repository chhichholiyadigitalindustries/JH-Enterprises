import { ClipboardList } from 'lucide-react';
import Button from '../components/common/Button';
import './Pages.css';

export default function Orders() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Orders</span>
          <h1 className="page-header__title">Order History</h1>
          <p className="page-header__subtitle">
            Frontend shell prepared for future retail and wholesale order tracking.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="panel-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
            <ClipboardList size={36} strokeWidth={1.5} style={{ margin: '0 auto 14px', color: 'var(--color-text-muted)' }} />
            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>
              No live orders in Phase 1 Demo
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '480px', margin: '0 auto 22px' }}>
              Backend order storage and invoice history are intentionally omitted in this
              frontend foundation phase.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Button to="/shop" variant="primary">
                Browse Products
              </Button>
              <Button to="/wholesale" variant="outline">
                Wholesale Enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
