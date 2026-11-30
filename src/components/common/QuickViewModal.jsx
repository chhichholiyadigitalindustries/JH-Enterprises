import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { formatINR } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from './Badge';
import Button from './Button';
import ProductImage from './ProductImage';
import './QuickViewModal.css';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (!product) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  const wishlisted = product ? isWishlisted(product.id) : false;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="quick-view-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            className="quick-view-modal"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="quick-view-modal__close"
              onClick={onClose}
              aria-label="Close quick view"
            >
              <X size={18} />
            </button>

            <div className="quick-view-modal__media">
              <ProductImage src={product.images?.[0]} alt={product.name} />
            </div>

            <div className="quick-view-modal__content">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="quick-view-modal__category">{product.category}</span>
                <Badge variant="default">Demo SKU</Badge>
              </div>

              <h3 className="quick-view-modal__title">{product.name}</h3>

              <div className="quick-view-modal__price-row tabular-nums">
                <span className="quick-view-modal__price">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="quick-view-modal__original">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="quick-view-modal__desc">{product.shortDescription}</p>

              <div className="quick-view-modal__wholesale-box tabular-nums">
                <div>
                  <span className="quick-view-modal__wholesale-label">
                    Demo Wholesale Rate
                  </span>
                  <span className="quick-view-modal__wholesale-value">
                    {formatINR(product.wholesalePrice)} / unit
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="quick-view-modal__wholesale-label">
                    Minimum Order Qty
                  </span>
                  <span className="quick-view-modal__wholesale-value">
                    {product.minimumOrderQuantity} units
                  </span>
                </div>
              </div>

              <div className="quick-view-modal__actions">
                <div className="quick-view-modal__btn-row">
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      addToCart(product.id, 1);
                      onClose();
                    }}
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const added = toggleWishlist(product.id);
                      showToast(
                        added
                          ? `Saved ${product.name} to wishlist`
                          : `Removed ${product.name} from wishlist`,
                        'wishlist'
                      );
                    }}
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      size={16}
                      fill={wishlisted ? 'currentColor' : 'none'}
                      color={wishlisted ? '#2563EB' : 'currentColor'}
                    />
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  fullWidth
                >
                  View Full Specifications
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
