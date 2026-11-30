import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from 'lucide-react';
import jhLogo from '../../assets/images/jh-enterprises-logo.png';
import { useStoreData } from '../../context/StoreDataContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import MobileMenu from './MobileMenu';
import SearchOverlay from './SearchOverlay';
import './Navbar.css';

const SECRET_CLICK_TARGET = 5;
const SECRET_WINDOW_MS = 2000;

export default function Navbar() {
  const navigate = useNavigate();
  const { categories } = useStoreData();
  const { itemCount, showToast } = useCart();
  const { wishlistCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [secretPulse, setSecretPulse] = useState(false);
  const dropdownRef = useRef(null);
  const clickTimestampsRef = useRef([]);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleBrandLogoClick = (e) => {
    if (secretPulse) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const now = Date.now();
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    const recent = clickTimestampsRef.current.filter(
      (ts) => now - ts <= SECRET_WINDOW_MS
    );
    recent.push(now);
    clickTimestampsRef.current = recent;

    resetTimerRef.current = setTimeout(() => {
      clickTimestampsRef.current = [];
    }, SECRET_WINDOW_MS);

    if (recent.length >= SECRET_CLICK_TARGET) {
      e.preventDefault();
      e.stopPropagation();
      clickTimestampsRef.current = [];
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      setSecretPulse(true);
      showToast('Opening admin sign-in...', 'wishlist');
      setTimeout(() => {
        setSecretPulse(false);
        navigate('/admin/login');
      }, 220);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navClass = ({ isActive }) =>
    `navbar__link ${isActive ? 'navbar__link--active' : ''}`.trim();

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container navbar">
          <div className="navbar__left">
            <button
              type="button"
              className="navbar__menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} strokeWidth={2} />
            </button>

            <Link
              to="/"
              className={`navbar__brand ${secretPulse ? 'navbar__brand--activated' : ''}`}
              aria-label="JH ENTERPRISES Home"
              onClick={handleBrandLogoClick}
            >
              <img
                src={jhLogo}
                alt="JH ENTERPRISES — Mobile Accessories Wholesale & Retail"
                className="navbar__logo-img"
              />
            </Link>
          </div>

          <nav className="navbar__links" aria-label="Primary navigation">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navClass}>
              Shop
            </NavLink>

            <div
              className="navbar__dropdown-wrap"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className="navbar__dropdown-trigger"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                Categories
                <ChevronDown
                  size={15}
                  style={{
                    transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className="navbar__dropdown-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="navbar__dropdown-grid">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/shop?category=${cat.slug}`}
                          className="navbar__dropdown-item"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="navbar__dropdown-title">{cat.name}</span>
                          <span className="navbar__dropdown-desc">{cat.productCountLabel}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="navbar__dropdown-footer">
                      <span style={{ color: 'var(--color-text-muted)' }}>
                        Wholesale &amp; Retail Accessories
                      </span>
                      <Link
                        to="/shop"
                        className="navbar__dropdown-all"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Browse All Products <ArrowRight size={13} />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/wholesale" className={navClass}>
              Wholesale
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navClass}>
              Contact
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
            >
              <Search size={19} strokeWidth={1.9} />
            </button>

            <Link
              to="/account"
              className="navbar__icon-btn navbar__account-btn"
              aria-label="Customer account"
            >
              <User size={19} strokeWidth={1.9} />
            </Link>

            <Link
              to="/wishlist"
              className="navbar__icon-btn"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <Heart size={19} strokeWidth={1.9} />
              {wishlistCount > 0 && (
                <span className="navbar__badge-count tabular-nums">{wishlistCount}</span>
              )}
            </Link>

            <Link
              to="/cart"
              className="navbar__icon-btn"
              aria-label={`Shopping cart (${itemCount} items)`}
            >
              <ShoppingBag size={19} strokeWidth={1.9} />
              <AnimatePresence mode="popLayout">
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="navbar__badge-count tabular-nums"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
