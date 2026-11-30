import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreDataProvider, useStoreData } from './context/StoreDataContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wholesale from './pages/Wholesale';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import Button from './components/common/Button';

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'));
const AdminDealers = lazy(() => import('./pages/admin/AdminDealers'));
const AdminInventory = lazy(() => import('./pages/admin/AdminInventory'));
const AdminCoupons = lazy(() => import('./pages/admin/AdminCoupons'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

function RouteLoader() {
  return (
    <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
      Loading module...
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function StorefrontShell() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

function AdminProtectedShell() {
  const { adminAuth } = useStoreData();
  if (!adminAuth?.isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <AdminLayout>
      <Suspense fallback={<RouteLoader />}>
        <Outlet />
      </Suspense>
    </AdminLayout>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="panel-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <h1 style={{ marginBottom: '10px' }}>Page Not Found</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '22px' }}>
            The route you requested is unavailable.
          </p>
          <Button to="/" variant="primary">
            Return to Home
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <StoreDataProvider>
          <WishlistProvider>
            <CartProvider>
              <ScrollToTop />
              <Routes>
                {/* Storefront Routes */}
                <Route element={<StorefrontShell />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/wholesale" element={<Wholesale />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>

                {/* Admin Auth & Protected Dashboard Routes */}
                <Route
                  path="/admin/login"
                  element={
                    <Suspense fallback={<RouteLoader />}>
                      <AdminLogin />
                    </Suspense>
                  }
                />
                <Route path="/admin" element={<AdminProtectedShell />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="dealers" element={<AdminDealers />} />
                  <Route path="inventory" element={<AdminInventory />} />
                  <Route path="coupons" element={<AdminCoupons />} />
                  <Route path="reports" element={<AdminReports />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
              </Routes>
            </CartProvider>
          </WishlistProvider>
        </StoreDataProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
