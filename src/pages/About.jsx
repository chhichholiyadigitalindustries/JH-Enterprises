import wholesaleBannerImg from '../assets/images/wholesale-banner.jpg';
import Button from '../components/common/Button';
import ProductImage from '../components/common/ProductImage';
import './Pages.css';

export default function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Brand Profile</span>
          <h1 className="page-header__title">About JH ENTERPRISES</h1>
          <p className="page-header__subtitle">
            An Indian mobile accessories wholesale and retail storefront built around
            everyday device essentials and reliable business sourcing.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="two-col-layout" style={{ alignItems: 'center' }}>
            <div className="panel-card">
              <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '12px' }}>
                Focused on Practical Mobile Hardware
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '14px' }}>
                JH ENTERPRISES brings together core smartphone accessories — from fast
                GaN wall adapters and braided USB-C cables to audio gear, power banks,
                covers, and tempered glass — in a structured catalog suited for both
                retail counters and individual buyers.
              </p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '22px' }}>
                This website is currently running as Phase 1 of a multi-step frontend
                ecommerce demo, designed to establish a clean visual identity and
                scalable product architecture before connecting backend services.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Button to="/shop" variant="primary">
                  Explore Catalogue
                </Button>
                <Button to="/wholesale" variant="outline">
                  Wholesale Enquiry
                </Button>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
              <ProductImage src={wholesaleBannerImg} alt="JH Enterprises wholesale accessory display" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
