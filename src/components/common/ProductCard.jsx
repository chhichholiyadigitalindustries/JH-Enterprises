import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatINR } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from './Badge';
import ProductImage from './ProductImage';
import './ProductCard.css';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;
  const hasSecondaryImage = product.images && product.images.length > 1;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `Saved ${product.name} to wishlist`
        : `Removed ${product.name} from wishlist`,
      'wishlist'
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link
          to={`/product/${product.id}`}
          className="product-card__link-media"
          aria-label={`View ${product.name}`}
        >
          <ProductImage
            src={product.images?.[0]}
            alt={product.name}
            className={`product-card__img product-card__img--primary ${
              hasSecondaryImage ? 'product-card__img--has-secondary' : ''
            }`}
          />
          {hasSecondaryImage && (
            <ProductImage
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className="product-card__img product-card__img--secondary"
            />
          )}
        </Link>

        <div className="product-card__badges">
          {hasDiscount && (
            <Badge variant="discount">-{discountPercent}%</Badge>
          )}
          {product.stockStatus === 'Low Stock' && (
            <Badge variant="warning">Low Stock</Badge>
          )}
        </div>

        <div className="product-card__actions-top">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            animate={wishlisted ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.24 }}
            onClick={handleWishlist}
            className={`product-card__icon-btn ${
              wishlisted ? 'product-card__icon-btn--active' : ''
            }`}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
          >
            <Heart
              size={16}
              strokeWidth={2}
              fill={wishlisted ? 'currentColor' : 'none'}
            />
          </motion.button>

          {onQuickView && (
            <button
              type="button"
              onClick={handleQuickView}
              className="product-card__icon-btn"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye size={16} strokeWidth={2} />
            </button>
          )}
        </div>

        <div className="product-card__quick-add-desktop">
          <button
            type="button"
            onClick={handleAdd}
            className={`product-card__quick-add-btn ${
              justAdded ? 'product-card__quick-add-btn--added' : ''
            }`}
          >
            {justAdded ? (
              <>
                <Check size={15} strokeWidth={2.2} />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={15} strokeWidth={2} />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta-row">
          <span className="product-card__category">{product.category}</span>
          <span className="product-card__moq" title="Wholesale Minimum Order Quantity (Demo)">
            MOQ {product.minimumOrderQuantity}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card__title">
          {product.name}
        </Link>

        <div className="product-card__footer">
          <div className="product-card__prices tabular-nums">
            <span className="product-card__price">{formatINR(product.price)}</span>
            {hasDiscount && (
              <span className="product-card__original">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="product-card__mobile-add">
          <button
            type="button"
            onClick={handleAdd}
            className={`product-card__quick-add-btn ${
              justAdded ? 'product-card__quick-add-btn--added' : ''
            }`}
          >
            {justAdded ? (
              <>
                <Check size={14} strokeWidth={2.2} />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} strokeWidth={2} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
