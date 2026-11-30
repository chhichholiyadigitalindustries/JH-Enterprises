import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  IndianRupee,
  Package,
  Plus,
  ShoppingCart,
  UserCheck,
  Users,
} from 'lucide-react';
import { demoAnalyticsByRange, ORDER_STATUSES } from '../../data/adminSeedData';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import StatCard from '../../components/admin/StatCard';
import DataTable from '../../components/admin/DataTable';
import { SalesAreaChart } from '../../components/admin/AdminCharts';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

export const orderStatusBadgeVariant = (status) => {
  switch (status) {
    case 'Delivered':
      return 'success';
    case 'Shipped':
    case 'Confirmed':
      return 'primary';
    case 'Processing':
    case 'Pending':
      return 'warning';
    case 'Cancelled':
      return 'default';
    default:
      return 'default';
  }
};

export default function AdminDashboard() {
  const { products, orders, customers, dealers } = useStoreData();
  const [range, setRange] = useState('7D');

  const demoRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const lowStockProducts = products.filter((p) => p.stockQuantity <= 10);
  const pendingDealers = dealers.filter((d) => d.status === 'Pending').length;
  const topProducts = products.filter((p) => p.bestseller).slice(0, 5);

  const statusCounts = ORDER_STATUSES.map((st) => ({
    status: st,
    count: orders.filter((o) => o.status === st).length,
  }));

  const recentColumns = [
    {
      key: 'id',
      label: 'Order ID (Demo)',
      render: (row) => <strong style={{ color: 'var(--color-navy)' }}>{row.id}</strong>,
    },
    { key: 'customerName', label: 'Customer' },
    { key: 'date', label: 'Date' },
    {
      key: 'total',
      label: 'Total',
      render: (row) => (
        <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-navy)' }}>
          {formatINR(row.total)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={orderStatusBadgeVariant(row.status)}>{row.status}</Badge>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Dashboard Overview</h1>
          <p className="admin-page-head__sub">
            Sample operational metrics for JH ENTERPRISES (All figures are frontend DEMO DATA).
          </p>
        </div>

        <div className="admin-page-head__actions">
          <Button to="/admin/products?new=1" variant="primary" size="sm">
            <Plus size={15} /> Add Product
          </Button>
          <Button to="/admin/orders" variant="outline" size="sm">
            Review Orders
          </Button>
          <Button to="/admin/dealers" variant="outline" size="sm">
            <UserCheck size={15} /> Dealers ({pendingDealers})
          </Button>
          <Button to="/admin/inventory" variant="outline" size="sm">
            <Boxes size={15} /> Stock Control
          </Button>
        </div>
      </div>

      <div className="admin-kpi-grid">
        <StatCard
          label="Total Products"
          value={products.length}
          hint={`${products.filter((p) => p.active !== false).length} active on storefront`}
          icon={Package}
        />
        <StatCard
          label="Total Orders (Demo)"
          value={orders.length}
          hint="Illustrative retail & wholesale orders"
          icon={ShoppingCart}
        />
        <StatCard
          label="Total Customers (Demo)"
          value={customers.length}
          hint={`${customers.filter((c) => c.accountType === 'Wholesale Buyer').length} wholesale buyer profiles`}
          icon={Users}
        />
        <StatCard
          label="Demo Revenue"
          value={formatINR(demoRevenue)}
          hint="Sample non-cancelled demo order sum"
          icon={IndianRupee}
        />
      </div>

      <div className="admin-two-col">
        <div className="admin-card">
          <div className="admin-card__head">
            <div>
              <h2 className="admin-card__title">Sales Overview (Demo Data)</h2>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                Hover data points for period breakdown
              </p>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['7D', '30D', '90D'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  className={`shop-pill ${range === key ? 'shop-pill--active' : ''}`}
                  style={{ padding: '5px 11px' }}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
          <SalesAreaChart data={demoAnalyticsByRange[range]} metric="sales" />
        </div>

        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Order Status Summary (Demo)</h2>
            <Link to="/admin/orders" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
              Manage All
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {statusCounts.map((item) => (
              <div
                key={item.status}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                  {item.status}
                </span>
                <strong className="tabular-nums" style={{ fontSize: 'var(--text-base)', color: 'var(--color-navy)' }}>
                  {item.count}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-two-col">
        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Recent Orders (Demo)</h2>
            <Link
              to="/admin/orders"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)' }}
            >
              View All <ArrowUpRight size={13} />
            </Link>
          </div>
          <DataTable columns={recentColumns} rows={orders.slice(0, 5)} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="admin-card">
            <div className="admin-card__head">
              <h2 className="admin-card__title" style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <AlertTriangle size={16} color="var(--color-warning)" />
                Low Stock Alerts ({lowStockProducts.length})
              </h2>
              <Link to="/admin/inventory" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
                Restock
              </Link>
            </div>
            {lowStockProducts.length === 0 ? (
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                All demo SKUs are stocked above 10 units.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {lowStockProducts.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      paddingBottom: '8px',
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-navy)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{p.sku}</div>
                    </div>
                    <Badge variant={p.stockQuantity === 0 ? 'default' : 'warning'}>
                      {p.stockQuantity} left
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="admin-card">
            <div className="admin-card__head">
              <h2 className="admin-card__title">Top Selling Products (Demo)</h2>
              <Link to="/admin/products" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
                Catalog
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topProducts.map((p) => (
                <div
                  key={p.id}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', fontSize: 'var(--text-sm)' }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{p.name}</span>
                  <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-primary)', whiteSpace: 'nowrap' }}>
                    {formatINR(p.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
