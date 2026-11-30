import { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { ORDER_STATUSES } from '../../data/adminSeedData';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { orderStatusBadgeVariant } from './AdminDashboard';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useStoreData();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const now = new Date('2026-11-30');
    return orders.filter((ord) => {
      const matchesQ =
        !q ||
        ord.id.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.city.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' || ord.status === statusFilter;

      let matchesDate = true;
      if (dateFilter !== 'all') {
        const diffDays = (now - new Date(ord.date)) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d') matchesDate = diffDays <= 7;
        if (dateFilter === '30d') matchesDate = diffDays <= 30;
      }

      return matchesQ && matchesStatus && matchesDate;
    });
  }, [orders, query, statusFilter, dateFilter]);

  const activeOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  const columns = [
    {
      key: 'id',
      label: 'Order ID',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--color-navy)' }}>{row.id}</strong>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
            {row.orderType}
          </div>
        </div>
      ),
    },
    {
      key: 'customerName',
      label: 'Customer (Demo)',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
            {row.customerName}
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
            {row.city}
          </div>
        </div>
      ),
    },
    { key: 'date', label: 'Date' },
    {
      key: 'items',
      label: 'Items',
      render: (row) => (
        <span className="tabular-nums">
          {row.items.reduce((s, i) => s + i.qty, 0)} units ({row.items.length} SKUs)
        </span>
      ),
    },
    {
      key: 'total',
      label: 'Total',
      render: (row) => (
        <strong className="tabular-nums" style={{ color: 'var(--color-navy)' }}>
          {formatINR(row.total)}
        </strong>
      ),
    },
    { key: 'paymentMethod', label: 'Payment' },
    {
      key: 'status',
      label: 'Order Status',
      render: (row) => (
        <select
          className="shop-select"
          style={{ height: '34px', width: 'auto', minWidth: '132px', fontSize: '12px' }}
          value={row.status}
          onChange={(e) => updateOrderStatus(row.id, e.target.value)}
          aria-label={`Status for ${row.id}`}
        >
          {ORDER_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: 'view',
      label: 'Details',
      render: (row) => (
        <button
          type="button"
          className="admin-icon-btn"
          style={{ width: '32px', height: '32px' }}
          onClick={() => setSelectedOrder(row)}
          aria-label={`View order ${row.id}`}
        >
          <Eye size={14} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Order Management</h1>
          <p className="admin-page-head__sub">
            Sample retail and wholesale orders (DEMO DATA — no live transactions).
          </p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', minWidth: '230px', flex: '1 1 230px', maxWidth: '320px' }}>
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
              placeholder="Search Order ID or customer..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="admin-toolbar__filters">
            <select
              className="shop-select"
              style={{ width: 'auto', minWidth: '150px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              className="shop-select"
              style={{ width: 'auto', minWidth: '140px' }}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="all">All Dates</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>

        <DataTable columns={columns} rows={filtered} />
      </div>

      <AdminModal
        isOpen={Boolean(activeOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details — ${activeOrder?.id || ''}`}
        footer={
          <Button variant="outline" size="sm" onClick={() => setSelectedOrder(null)}>
            Close
          </Button>
        }
      >
        {activeOrder && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>
                  {activeOrder.customerName}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  {activeOrder.customerEmail} • {activeOrder.city}
                </div>
              </div>
              <Badge variant={orderStatusBadgeVariant(activeOrder.status)}>
                {activeOrder.status}
              </Badge>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', paddingBlock: '12px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '10px' }}>
                Line Items (Demo)
              </div>
              {activeOrder.items.map((item, i) => (
                <div
                  key={i}
                  className="tabular-nums"
                  style={{ display: 'flex', justifyContent: 'space-between', paddingBlock: '6px', fontSize: 'var(--text-sm)' }}
                >
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <strong>{formatINR(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <label className="form-label" htmlFor="modal-order-status">
                  Update Status
                </label>
                <select
                  id="modal-order-status"
                  className="shop-select"
                  style={{ width: '170px', height: '38px' }}
                  value={activeOrder.status}
                  onChange={(e) => updateOrderStatus(activeOrder.id, e.target.value)}
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="tabular-nums" style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  {activeOrder.paymentMethod}
                </div>
                <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--color-navy)' }}>
                  Total: {formatINR(activeOrder.total)}
                </div>
              </div>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
