import { useMemo, useState } from 'react';
import { AlertTriangle, Boxes, Minus, PackageX, Plus, Search } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import StatCard from '../../components/admin/StatCard';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

export default function AdminInventory() {
  const { products, inventoryLogs, adjustStock } = useStoreData();
  const [filterMode, setFilterMode] = useState('all');
  const [query, setQuery] = useState('');
  const [adjustTarget, setAdjustTarget] = useState(null);
  const [deltaInput, setDeltaInput] = useState('10');
  const [reason, setReason] = useState('Demo Warehouse Restock');

  const totalUnits = products.reduce((s, p) => s + (Number(p.stockQuantity) || 0), 0);
  const lowStockCount = products.filter(
    (p) => p.stockQuantity > 0 && p.stockQuantity <= 10
  ).length;
  const outOfStockCount = products.filter((p) => p.stockQuantity <= 0).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q);
      if (filterMode === 'low') return matchesQ && p.stockQuantity > 0 && p.stockQuantity <= 10;
      if (filterMode === 'out') return matchesQ && p.stockQuantity <= 0;
      return matchesQ;
    });
  }, [products, filterMode, query]);

  const inventoryColumns = [
    {
      key: 'sku',
      label: 'SKU',
      render: (row) => <code>{row.sku}</code>,
    },
    {
      key: 'name',
      label: 'Product Name',
      render: (row) => <strong style={{ color: 'var(--color-navy)' }}>{row.name}</strong>,
    },
    { key: 'category', label: 'Category' },
    {
      key: 'stockQuantity',
      label: 'Stock Level',
      render: (row) => (
        <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>{row.stockQuantity}</strong>
          <Badge
            variant={
              row.stockQuantity <= 0
                ? 'default'
                : row.stockQuantity <= 10
                ? 'warning'
                : 'success'
            }
          >
            {row.stockStatus}
          </Badge>
        </div>
      ),
    },
    {
      key: 'adjust',
      label: 'Quick Adjust',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            className="admin-icon-btn"
            style={{ width: '30px', height: '30px' }}
            onClick={() => adjustStock(row.id, -5, 'Quick Admin Reduction')}
            title="Remove 5 units"
            aria-label={`Decrease stock for ${row.name}`}
          >
            <Minus size={13} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            style={{ width: '30px', height: '30px' }}
            onClick={() => adjustStock(row.id, 10, 'Quick Admin Restock')}
            title="Add 10 units"
            aria-label={`Increase stock for ${row.name}`}
          >
            <Plus size={13} />
          </button>
          <Button
            variant="outline"
            size="sm"
            style={{ height: '30px', padding: '0 10px' }}
            onClick={() => {
              setAdjustTarget(row);
              setDeltaInput('20');
              setReason('Demo Warehouse Restock');
            }}
          >
            Adjust
          </Button>
        </div>
      ),
    },
  ];

  const logColumns = [
    { key: 'date', label: 'Timestamp' },
    { key: 'sku', label: 'SKU', render: (r) => <code>{r.sku}</code> },
    { key: 'productName', label: 'Product' },
    {
      key: 'delta',
      label: 'Change',
      render: (r) => (
        <strong
          className="tabular-nums"
          style={{ color: r.delta >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}
        >
          {r.delta >= 0 ? `+${r.delta}` : r.delta}
        </strong>
      ),
    },
    {
      key: 'newStock',
      label: 'Resulting Stock',
      render: (r) => (
        <span className="tabular-nums">
          {r.previousStock} → <strong>{r.newStock}</strong>
        </span>
      ),
    },
    { key: 'reason', label: 'Reason' },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Inventory Control</h1>
          <p className="admin-page-head__sub">
            Adjusting stock updates product availability on the Storefront immediately.
          </p>
        </div>
      </div>

      <div className="admin-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <StatCard label="Total Units Across SKUs" value={totalUnits} icon={Boxes} />
        <StatCard label="Low Stock Alerts (≤ 10)" value={lowStockCount} icon={AlertTriangle} />
        <StatCard label="Out of Stock SKUs" value={outOfStockCount} icon={PackageX} />
      </div>

      <div className="admin-card" style={{ marginBottom: '22px' }}>
        <div className="admin-toolbar">
          <div className="shop-filter-pills">
            <button
              type="button"
              className={`shop-pill ${filterMode === 'all' ? 'shop-pill--active' : ''}`}
              onClick={() => setFilterMode('all')}
            >
              All SKUs ({products.length})
            </button>
            <button
              type="button"
              className={`shop-pill ${filterMode === 'low' ? 'shop-pill--active' : ''}`}
              onClick={() => setFilterMode('low')}
            >
              Low Stock ({lowStockCount})
            </button>
            <button
              type="button"
              className={`shop-pill ${filterMode === 'out' ? 'shop-pill--active' : ''}`}
              onClick={() => setFilterMode('out')}
            >
              Out of Stock ({outOfStockCount})
            </button>
          </div>

          <div style={{ position: 'relative', minWidth: '230px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-light)',
              }}
            />
            <input
              type="search"
              className="shop-input"
              style={{ paddingLeft: '36px' }}
              placeholder="Search by SKU or product..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <DataTable columns={inventoryColumns} rows={filtered} />
      </div>

      <div className="admin-card">
        <div className="admin-card__head">
          <h2 className="admin-card__title">Stock Movement History (Demo Log)</h2>
        </div>
        <DataTable columns={logColumns} rows={inventoryLogs} />
      </div>

      <AdminModal
        isOpen={Boolean(adjustTarget)}
        onClose={() => setAdjustTarget(null)}
        title={`Adjust Stock — ${adjustTarget?.sku || ''}`}
        size="sm"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setAdjustTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" form="inv-adjust-form" variant="primary" size="sm">
              Apply Adjustment
            </Button>
          </>
        }
      >
        {adjustTarget && (
          <form
            id="inv-adjust-form"
            onSubmit={(e) => {
              e.preventDefault();
              adjustStock(adjustTarget.id, Number(deltaInput) || 0, reason);
              setAdjustTarget(null);
            }}
          >
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: '14px', color: 'var(--color-text-secondary)' }}>
              <strong>{adjustTarget.name}</strong> — Current stock:{' '}
              <strong>{adjustTarget.stockQuantity} units</strong>
            </p>
            <div className="form-group">
              <label className="form-label" htmlFor="inv-delta">
                Quantity Change (use negative to deduct)
              </label>
              <input
                id="inv-delta"
                type="number"
                className="form-input"
                required
                value={deltaInput}
                onChange={(e) => setDeltaInput(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="inv-reason">Reason</label>
              <input
                id="inv-reason"
                className="form-input"
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          </form>
        )}
      </AdminModal>
    </div>
  );
}
