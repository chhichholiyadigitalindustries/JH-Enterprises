import { Link } from 'react-router-dom';
import { Globe, Instagram, Linkedin, Mail, MapPin, Phone, Store } from 'lucide-react';
import jhLogo from '../../assets/images/jh-enterprises-logo.png';
import { useStoreData } from '../../context/StoreDataContext';
import './Footer.css';

export default function Footer() {
  const { categories, settings } = useStoreData();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand__logo-wrap" aria-label="JH ENTERPRISES Home">
              <img
                src={jhLogo}
                alt={settings.storeName || 'JH ENTERPRISES'}
                className="footer-brand__logo-img"
              />
            </Link>
            <p className="footer-brand__desc">
              Mobile accessories wholesale &amp; retail storefront built for
              retailers, resellers, and everyday smartphone users across India.
            </p>
            <span className="footer-brand__demo-note">
              Frontend Demo • Sample Pricing &amp; Placeholder Contacts
            </span>
            <div className="footer-socials" aria-label="Social link placeholders">
              <a
                href="#social-instagram-placeholder"
                className="footer-social-btn"
                aria-label="Instagram placeholder"
                title="Editable Instagram Link Placeholder"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#social-linkedin-placeholder"
                className="footer-social-btn"
                aria-label="LinkedIn placeholder"
                title="Editable LinkedIn Link Placeholder"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#social-website-placeholder"
                className="footer-social-btn"
                aria-label="Website placeholder"
                title="Editable Website Link Placeholder"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-col__title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/shop" className="footer-link">Shop Catalogue</Link></li>
              <li><Link to="/wholesale" className="footer-link">Wholesale Enquiry</Link></li>
              <li><Link to="/about" className="footer-link">About JH Enterprises</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/account" className="footer-link">Customer Account</Link></li>
              <li><Link to="/orders" className="footer-link">Order History</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Categories</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop?category=${cat.slug}`} className="footer-link">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Business &amp; Contact</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Store size={16} />
                <span>[Wholesale Desk &amp; Showroom Name Placeholder]</span>
              </li>
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>{settings.contactAddress}</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <span>{settings.contactPhone}</span>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} />
                <span>{settings.contactEmail}</span>
              </li>
            </ul>
            <div style={{ marginTop: '18px' }}>
              <Link to="/wholesale" className="jh-btn jh-btn--primary jh-btn--sm">
                Submit Wholesale Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {settings.storeName || 'JH ENTERPRISES'}. All rights reserved (Frontend Demo).</p>
          <div className="footer-policies">
            <Link to="/wholesale">Wholesale Policy</Link>
            <Link to="/about">Privacy Policy (Placeholder)</Link>
            <Link to="/contact">Terms of Service (Placeholder)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
