import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const emptyCoupon = {
  code: '',
  type: 'percent',
  value: '10',
  minOrder: '1000',
  expiry: '2027-03-31',
  active: true,
  description: '',
};

export default function AdminCoupons() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useStoreData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCoupon);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyCoupon);
    setModalOpen(true);
  };

  const openEdit = (cpn) => {
    setEditing(cpn);
    setForm({
      code: cpn.code,
      type: cpn.type,
      value: String(cpn.value),
      minOrder: String(cpn.minOrder),
      expiry: cpn.expiry,
      active: Boolean(cpn.active),
      description: cpn.description || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.code.trim() || Number(form.value) <= 0) return;
    if (editing) updateCoupon(editing.id, form);
    else addCoupon(form);
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'code',
      label: 'Coupon Code',
      render: (row) => (
        <div>
          <code style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-navy)' }}>
            {row.code}
          </code>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
            {row.description}
          </div>
        </div>
      ),
    },
    {
      key: 'discount',
      label: 'Discount',
      render: (row) => (
        <strong className="tabular-nums" style={{ color: 'var(--color-primary)' }}>
          {row.type === 'percent' ? `${row.value}% OFF` : `${formatINR(row.value)} OFF`}
        </strong>
      ),
    },
    {
      key: 'minOrder',
      label: 'Min Order',
      render: (row) => <span className="tabular-nums">{formatINR(row.minOrder)}</span>,
    },
    { key: 'expiry', label: 'Expiry Date' },
    {
      key: 'active',
      label: 'Status',
      render: (row) => (
        <button
          type="button"
          onClick={() => updateCoupon(row.id, { active: !row.active })}
          title="Click to toggle status"
        >
          <Badge variant={row.active ? 'success' : 'default'}>
            {row.active ? 'Active' : 'Inactive'}
          </Badge>
        </button>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className="admin-icon-btn"
            style={{ width: '32px', height: '32px' }}
            onClick={() => openEdit(row)}
            aria-label={`Edit ${row.code}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            style={{ width: '32px', height: '32px', color: 'var(--color-danger)' }}
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.code}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Coupons &amp; Offers</h1>
          <p className="admin-page-head__sub">
            Create percentage or fixed INR promotional codes (Frontend Demo).
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={openAdd}>
          <Plus size={15} /> Add Coupon
        </Button>
      </div>

      <div className="admin-card">
        <DataTable columns={columns} rows={coupons} />
      </div>

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Coupon — ${editing.code}` : 'Create Coupon (Demo)'}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="coupon-form" variant="primary" size="sm">
              {editing ? 'Save Coupon' : 'Create Coupon'}
            </Button>
          </>
        }
      >
        <form id="coupon-form" onSubmit={handleSave}>
          <div className="two-col-layout" style={{ gap: '12px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="cpn-code">Coupon Code *</label>
              <input
                id="cpn-code"
                className="form-input"
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="e.g. FESTIVE15"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cpn-type">Discount Type</label>
              <select
                id="cpn-type"
                className="shop-select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="percent">Percentage (%)</option>
                <option value="fixed">Fixed Amount (INR)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cpn-val">
                {form.type === 'percent' ? 'Discount (%)' : 'Discount (INR)'} *
              </label>
              <input
                id="cpn-val"
                type="number"
                min="1"
                max={form.type === 'percent' ? 90 : undefined}
                className="form-input"
                required
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cpn-min">Min Order (INR)</label>
              <input
                id="cpn-min"
                type="number"
                min="0"
                className="form-input"
                value={form.minOrder}
                onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cpn-exp">Expiry Date</label>
              <input
                id="cpn-exp"
                type="date"
                className="form-input"
                value={form.expiry}
                onChange={(e) => setForm({ ...form, expiry: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cpn-desc">Offer Note</label>
            <input
              id="cpn-desc"
              className="form-input"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Short description..."
            />
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            Active Coupon
          </label>
        </form>
      </AdminModal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteCoupon(deleteTarget.id);
        }}
        title="Delete Coupon"
        message={`Delete promotional coupon "${deleteTarget?.code}"?`}
        confirmLabel="Delete Coupon"
      />
    </div>
  );
}
