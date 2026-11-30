import { Heart, Package, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Button from '../components/common/Button';
import './Pages.css';

export default function Account() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Dashboard Shell</span>
          <h1 className="page-header__title">Customer Account</h1>
          <p className="page-header__subtitle">
            Manage saved items, cart status, order history shell, and wholesale enquiries.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="trust-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div className="panel-card">
              <User size={22} color="var(--color-primary)" style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>Profile Status</h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                Guest / Demo Session. Sign in once backend accounts are enabled.
              </p>
              <Button to="/login" variant="outline" size="sm">
                Demo Sign In
              </Button>
            </div>

            <div className="panel-card">
              <ShoppingBag size={22} color="var(--color-primary)" style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>Active Cart ({itemCount})</h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                Review items currently saved in your browser cart.
              </p>
              <Button to="/cart" variant="outline" size="sm">
                Open Cart
              </Button>
            </div>

            <div className="panel-card">
              <Heart size={22} color="var(--color-primary)" style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>Wishlist ({wishlistCount})</h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                View mobile accessories shortlisted for your store or personal use.
              </p>
              <Button to="/wishlist" variant="outline" size="sm">
                View Wishlist
              </Button>
            </div>

            <div className="panel-card">
              <Package size={22} color="var(--color-primary)" style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>Order History</h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                Order tracking shell ready for Phase 2 database integration.
              </p>
              <Button to="/orders" variant="outline" size="sm">
                View Orders Shell
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
