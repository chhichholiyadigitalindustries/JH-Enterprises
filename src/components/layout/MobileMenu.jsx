import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, ShoppingBag, User, X } from 'lucide-react';
import jhLogo from '../../assets/images/jh-enterprises-logo.png';
import { useStoreData } from '../../context/StoreDataContext';
import './MobileMenu.css';

export default function MobileMenu({ isOpen, onClose }) {
  const { categories } = useStoreData();
  const [catsExpanded, setCatsExpanded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            className="mobile-drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer__head">
              <Link to="/" onClick={onClose} aria-label="JH Enterprises Home">
                <img
                  src={jhLogo}
                  alt="JH ENTERPRISES"
                  className="mobile-drawer__logo-img"
                />
              </Link>
              <button
                type="button"
                className="mobile-drawer__close"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-drawer__body">
              <nav className="mobile-drawer__nav">
                <Link to="/" className="mobile-drawer__link" onClick={onClose}>
                  Home
                </Link>
                <Link to="/shop" className="mobile-drawer__link" onClick={onClose}>
                  Shop All
                </Link>

                <button
                  type="button"
                  className="mobile-drawer__link"
                  onClick={() => setCatsExpanded((v) => !v)}
                  aria-expanded={catsExpanded}
                >
                  <span>Categories</span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: catsExpanded ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 160ms ease',
                    }}
                  />
                </button>

                {catsExpanded && (
                  <div className="mobile-drawer__cats-list">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="mobile-drawer__cat-link"
                        onClick={onClose}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}

                <Link to="/wholesale" className="mobile-drawer__link" onClick={onClose}>
                  Wholesale
                </Link>
                <Link to="/about" className="mobile-drawer__link" onClick={onClose}>
                  About
                </Link>
                <Link to="/contact" className="mobile-drawer__link" onClick={onClose}>
                  Contact
                </Link>
                <Link to="/orders" className="mobile-drawer__link" onClick={onClose}>
                  Orders
                </Link>
              </nav>
            </div>

            <div className="mobile-drawer__foot">
              <Link to="/account" className="jh-btn jh-btn--outline jh-btn--sm" onClick={onClose}>
                <User size={15} />
                Account
              </Link>
              <Link to="/wishlist" className="jh-btn jh-btn--outline jh-btn--sm" onClick={onClose}>
                <Heart size={15} />
                Wishlist
              </Link>
              <Link
                to="/cart"
                className="jh-btn jh-btn--primary jh-btn--sm"
                style={{ gridColumn: '1 / -1' }}
                onClick={onClose}
              >
                <ShoppingBag size={15} />
                View Cart
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
