import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { formatINR } from '../../data/products';
import ProductImage from '../common/ProductImage';
import './SearchOverlay.css';

export default function SearchOverlay({ isOpen, onClose }) {
  const { categories, filterStorefrontProducts } = useStoreData();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return filterStorefrontProducts({ query }).slice(0, 6);
  }, [query, filterStorefrontProducts]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="search-overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search accessories"
        >
          <motion.div
            className="search-overlay-panel"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <form className="search-overlay__bar" onSubmit={handleSubmit}>
              <Search size={18} color="var(--color-text-muted)" />
              <input
                ref={inputRef}
                type="search"
                className="search-overlay__input"
                placeholder="Search chargers, cables, cases, power banks, earbuds..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search mobile accessories"
              />
              {query && (
                <button
                  type="button"
                  className="search-overlay__close"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="button"
                className="search-overlay__close"
                onClick={onClose}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </form>

            <div className="search-overlay__body">
              {!query.trim() ? (
                <div>
                  <p className="search-overlay__section-label">Browse Categories</p>
                  <div className="search-overlay__chips">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="search-overlay__chip"
                        onClick={onClose}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div>
                  <p className="search-overlay__section-label">
                    Matching Products ({results.length})
                  </p>
                  <div className="search-overlay__results">
                    {results.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="search-overlay__result"
                        onClick={onClose}
                      >
                        <div className="search-overlay__thumb">
                          <ProductImage src={item.images?.[0]} alt={item.name} />
                        </div>
                        <div className="search-overlay__result-info">
                          <div className="search-overlay__result-name">{item.name}</div>
                          <div className="search-overlay__result-cat">{item.category}</div>
                        </div>
                        <div className="search-overlay__result-price tabular-nums">
                          {formatINR(item.price)}
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div style={{ marginTop: '14px', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="navbar__dropdown-all"
                    >
                      View all results in Shop <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                  No demo products matched &ldquo;{query}&rdquo;. Try searching for GaN, USB-C,
                  power bank, or case.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
