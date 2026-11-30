import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  Boxes,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  ShoppingCart,
  Tag,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import jhLogo from '../../assets/images/jh-enterprises-logo.png';
import { useStoreData } from '../../context/StoreDataContext';
import './AdminLayout.css';

const navGroups = [
  {
    label: 'Core',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
      { to: '/admin/products', label: 'Products', icon: Package },
      { to: '/admin/categories', label: 'Categories', icon: FolderTree },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
      { to: '/admin/dealers', label: 'Wholesale Dealers', icon: UserCheck },
      { to: '/admin/customers', label: 'Customers', icon: Users },
      { to: '/admin/coupons', label: 'Coupons & Offers', icon: Tag },
    ],
  },
  {
    label: 'Insights & System',
    items: [
      { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
      { to: '/admin/settings', label: 'Store Settings', icon: Settings },
    ],
  },
];

const routeTitles = {
  '/admin': 'Dashboard Overview',
  '/admin/products': 'Product Management',
  '/admin/categories': 'Category Management',
  '/admin/orders': 'Order Management',
  '/admin/customers': 'Customer Directory',
  '/admin/dealers': 'Wholesale Dealer Approvals',
  '/admin/inventory': 'Inventory Control',
  '/admin/coupons': 'Coupons & Offers',
  '/admin/reports': 'Reports & Analytics',
  '/admin/settings': 'Store Settings',
};

export default function AdminLayout({ children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    products,
    dealers,
    adminAuth,
    logoutAdmin,
    adminToast,
    dismissAdminToast,
  } = useStoreData();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const lowStockCount = products.filter((p) => p.stockQuantity <= 10).length;
  const pendingDealersCount = dealers.filter((d) => d.status === 'Pending').length;
  const currentTitle = routeTitles[pathname] || 'Admin';

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = quickSearch.trim();
    if (!q) return;
    navigate(`/admin/products?q=${encodeURIComponent(q)}`);
    setQuickSearch('');
  };

  return (
    <div className="admin-shell">
      {mobileOpen && (
        <div
          className="admin-mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`admin-sidebar ${
          collapsed ? 'admin-sidebar--collapsed' : ''
        } ${mobileOpen ? 'admin-sidebar--mobile-open' : ''}`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar__brand">
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className={`admin-sidebar__logo-link ${
              collapsed && !mobileOpen ? 'admin-sidebar__logo-link--collapsed' : ''
            }`}
            aria-label="JH Enterprises Admin Dashboard"
          >
            <div className="admin-sidebar__logo-badge">
              <img
                src={jhLogo}
                alt="JH ENTERPRISES"
                className="admin-sidebar__logo-img"
              />
            </div>
            {(!collapsed || mobileOpen) && (
              <div className="admin-sidebar__brand-text">
                <span className="admin-sidebar__subtitle">Admin Console</span>
              </div>
            )}
          </Link>
          {mobileOpen && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{ color: '#CBD5E1', padding: '4px' }}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="admin-sidebar__nav">
          {navGroups.map((group) => (
            <div key={group.label}>
              {(!collapsed || mobileOpen) && (
                <div className="admin-sidebar__section-label">{group.label}</div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const badgeCount =
                  item.to === '/admin/dealers'
                    ? pendingDealersCount
                    : item.to === '/admin/inventory'
                    ? lowStockCount
                    : 0;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `admin-nav-item ${
                        isActive ? 'admin-nav-item--active' : ''
                      } ${collapsed && !mobileOpen ? 'admin-nav-item--collapsed' : ''}`
                    }
                  >
                    <Icon size={18} strokeWidth={1.9} />
                    {(!collapsed || mobileOpen) && <span>{item.label}</span>}
                    {(!collapsed || mobileOpen) && badgeCount > 0 && (
                      <span className="admin-nav-item__badge">{badgeCount}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <Link
            to="/"
            className={`admin-nav-item ${
              collapsed && !mobileOpen ? 'admin-nav-item--collapsed' : ''
            }`}
            title="View Storefront"
          >
            <ExternalLink size={17} />
            {(!collapsed || mobileOpen) && <span>View Storefront</span>}
          </Link>
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate('/admin/login');
            }}
            className={`admin-nav-item ${
              collapsed && !mobileOpen ? 'admin-nav-item--collapsed' : ''
            }`}
            style={{ width: '100%', textAlign: 'left' }}
            title="Sign Out"
          >
            <LogOut size={17} />
            {(!collapsed || mobileOpen) && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-icon-btn admin-mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={18} />
            </button>

            <button
              type="button"
              className="admin-icon-btn admin-collapse-btn"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            </button>

            <nav className="admin-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/admin">Admin</Link>
              <ChevronRight size={14} />
              <span className="admin-breadcrumbs__current">{currentTitle}</span>
            </nav>
          </div>

          <div className="admin-topbar__right">
            <span className="admin-demo-pill">DEMO DATA • LOCAL STORAGE</span>

            <form className="admin-search-wrap" onSubmit={handleGlobalSearch}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '11px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-light)',
                }}
              />
              <input
                type="search"
                className="admin-search-input"
                placeholder="Search products / SKU..."
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                aria-label="Quick search admin catalog"
              />
            </form>

            <div className="admin-popover-wrap">
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label="Admin notifications"
              >
                <Bell size={17} />
                {(lowStockCount > 0 || pendingDealersCount > 0) && (
                  <span className="admin-icon-btn__dot" />
                )}
              </button>

              {notifOpen && (
                <div className="admin-popover">
                  <div className="admin-popover__title">Demo Alerts</div>
                  <button
                    type="button"
                    className="admin-popover__item"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate('/admin/inventory');
                    }}
                  >
                    <span>Low / Out of Stock SKUs</span>
                    <strong style={{ color: 'var(--color-warning)' }}>{lowStockCount}</strong>
                  </button>
                  <button
                    type="button"
                    className="admin-popover__item"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate('/admin/dealers');
                    }}
                  >
                    <span>Pending Dealer Applications</span>
                    <strong style={{ color: 'var(--color-primary)' }}>
                      {pendingDealersCount}
                    </strong>
                  </button>
                </div>
              )}
            </div>

            <div className="admin-popover-wrap">
              <button
                type="button"
                className="admin-profile-btn"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
              >
                <span className="admin-profile-avatar">JH</span>
                <span className="admin-profile-name">
                  {adminAuth?.email || 'admin@jhenterprises.demo'}
                </span>
              </button>

              {profileOpen && (
                <div className="admin-popover" style={{ width: '230px' }}>
                  <div className="admin-popover__title">Demo Admin Session</div>
                  <Link
                    to="/"
                    className="admin-popover__item"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span>Open Storefront</span>
                    <ExternalLink size={14} />
                  </Link>
                  <Link
                    to="/admin/settings"
                    className="admin-popover__item"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span>Store Settings</span>
                    <Settings size={14} />
                  </Link>
                  <button
                    type="button"
                    className="admin-popover__item"
                    onClick={() => {
                      setProfileOpen(false);
                      logoutAdmin();
                      navigate('/admin/login');
                    }}
                    style={{ color: 'var(--color-danger)' }}
                  >
                    <span>Sign Out</span>
                    <LogOut size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>

      <div className="toast-container" aria-live="polite">
        <AnimatePresence>
          {adminToast && (
            <motion.div
              key={adminToast.id}
              className="toast-pill"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
            >
              <CheckCircle2 size={16} className="toast-pill__icon" />
              <span>{adminToast.message}</span>
              <button
                type="button"
                className="toast-pill__close"
                onClick={dismissAdminToast}
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
