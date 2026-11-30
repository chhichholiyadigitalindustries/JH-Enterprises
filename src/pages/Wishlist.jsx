import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/common/ProductCard';
import Button from '../components/common/Button';
import './Pages.css';

export default function Wishlist() {
  const { wishlistProducts } = useWishlist();

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Saved Items</span>
          <h1 className="page-header__title">Your Wishlist ({wishlistProducts.length})</h1>
          <p className="page-header__subtitle">
            Shortlist accessories to review retail margins or move them into your cart.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {wishlistProducts.length > 0 ? (
            <div className="grid-products">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="panel-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
              <Heart size={36} strokeWidth={1.5} style={{ margin: '0 auto 14px', color: 'var(--color-text-muted)' }} />
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>
                No saved items yet
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '22px' }}>
                Tap the heart icon on any product card to save accessories here.
              </p>
              <Button to="/shop" variant="primary">
                Explore Catalogue
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
