import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Info, Minus, Plus, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/products';
import { useStoreData } from '../context/StoreDataContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ProductCard from '../components/common/ProductCard';
import QuickViewModal from '../components/common/QuickViewModal';
import ProductImage from '../components/common/ProductImage';
import './Pages.css';

export default function ProductDetails() {
  const { id } = useParams();
  const { getProductById, storefrontProducts } = useStoreData();
  const product = getProductById(id);
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [qty, setQty] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setSelectedImage(0);
    setQty(1);
    setSelectedVariant(product?.variants?.[0] || '');
  }, [id, product]);

  if (!product || product.active === false) {
    return (
      <section className="section">
        <div className="container">
          <div className="panel-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
            <h1 style={{ marginBottom: '10px' }}>Product Not Found</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '22px' }}>
              The requested demo product could not be located in the active catalogue.
            </p>
            <Button to="/shop" variant="primary">
              Back to Shop
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stockQuantity <= 0 || product.stockStatus === 'Out of Stock';
  const related = storefrontProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="section-sm">
        <div className="container">
          <div style={{ marginBottom: '20px' }}>
            <Link
              to="/shop"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-text-muted)',
              }}
            >
              <ArrowLeft size={15} /> Back to Shop
            </Link>
          </div>

          <div className="pdp-grid">
            <div>
              <div className="pdp-gallery__main">
                <ProductImage
                  src={product.images?.[selectedImage] || product.images?.[0]}
                  alt={product.name}
                  loading="eager"
                />
              </div>
              {product.images?.length > 1 && (
                <div className="pdp-gallery__thumbs">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`pdp-thumb ${selectedImage === idx ? 'pdp-thumb--active' : ''}`}
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`View angle ${idx + 1}`}
                    >
                      <ProductImage src={img} alt={`${product.name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <Badge variant="primary">{product.category}</Badge>
                <Badge variant="default">{product.brand}</Badge>
                <Badge
                  variant={
                    isOutOfStock
                      ? 'default'
                      : product.stockStatus === 'Low Stock'
                      ? 'warning'
                      : 'success'
                  }
                >
                  {product.stockStatus} (Demo)
                </Badge>
              </div>

              <h1 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '12px' }}>
                {product.name}
              </h1>

              <div className="tabular-nums" style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-navy)' }}>
                  {formatINR(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-light)', textDecoration: 'line-through' }}>
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  Sample Retail Price • Demo Rating {product.rating}/5 ({product.reviewCount} sample)
                </span>
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: '18px' }}>
                {product.description}
              </p>

              {product.variants?.length > 0 && (
                <div style={{ marginBottom: '18px' }}>
                  <span className="form-label" style={{ display: 'block', marginBottom: '8px' }}>
                    Variant: <strong style={{ color: 'var(--color-navy)' }}>{selectedVariant || product.variants[0]}</strong>
                  </span>
                  <div className="variant-pills">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        className={`shop-pill ${
                          (selectedVariant || product.variants[0]) === variant
                            ? 'shop-pill--active'
                            : ''
                        }`}
                        onClick={() => setSelectedVariant(variant)}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="demo-banner" style={{ marginBottom: '18px' }}>
                <Info size={16} color="var(--color-primary)" />
                <span>
                  Wholesale Reference (Demo): <strong>{formatINR(product.wholesalePrice)} / unit</strong> for{' '}
                  <strong>MOQ {product.minimumOrderQuantity}+ units</strong>.
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
                <div className="qty-stepper" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    disabled={isOutOfStock}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    disabled={isOutOfStock}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product.id, qty, selectedVariant || product.variants?.[0])}
                  style={{ flex: 1, minWidth: '160px' }}
                >
                  <ShoppingBag size={16} />
                  {isOutOfStock ? 'Out of Stock (Demo)' : 'Add to Cart'}
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    const added = toggleWishlist(product.id);
                    showToast(
                      added ? `Saved ${product.name} to wishlist` : `Removed from wishlist`,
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

              <Button to="/wholesale" variant="ghost" size="sm" fullWidth>
                Need Bulk Quantity ({product.minimumOrderQuantity}+ units)? Request Wholesale Quote
              </Button>

              <div className="pdp-specs">
                {Object.entries(product.specifications || {}).map(([key, val]) => (
                  <div className="pdp-spec-row" key={key}>
                    <span style={{ color: 'var(--color-text-muted)' }}>{key}</span>
                    <span style={{ fontWeight: 600, color: 'var(--color-navy)', textAlign: 'right' }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: '64px' }}>
              <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '20px' }}>
                Related in {product.category}
              </h2>
              <div className="grid-products">
                {related.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
