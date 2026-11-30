import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { presetProductImages } from '../../data/adminSeedData';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Button from '../../components/common/Button';
import ProductImage from '../../components/common/ProductImage';

export default function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useStoreData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    name: '',
    shortLabel: '',
    productCountLabel: '',
    description: '',
    image: presetProductImages[0].url,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      shortLabel: 'Accessories',
      productCountLabel: 'Curated SKUs',
      description: '',
      image: presetProductImages[0].url,
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      shortLabel: cat.shortLabel || '',
      productCountLabel: cat.productCountLabel || '',
      description: cat.description || '',
      image: cat.image || presetProductImages[0].url,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      updateCategory(editing.id, form);
    } else {
      addCategory(form);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'name',
      label: 'Category',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '44px', height: '36px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: '#F2F4F7', flexShrink: 0 }}>
            <ProductImage src={row.image} alt={row.name} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{row.name}</div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>/{row.slug}</div>
          </div>
        </div>
      ),
    },
    { key: 'shortLabel', label: 'Department Tag' },
    { key: 'productCountLabel', label: 'Display Subtitle' },
    {
      key: 'count',
      label: 'Linked SKUs',
      render: (row) => (
        <strong className="tabular-nums">
          {products.filter((p) => p.categorySlug === row.slug).length}
        </strong>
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
            aria-label={`Edit ${row.name}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            style={{ width: '32px', height: '32px', color: 'var(--color-danger)' }}
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.name}`}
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
          <h1 className="admin-page-head__title">Categories</h1>
          <p className="admin-page-head__sub">
            Manage storefront navigation categories and department cards.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={openAdd}>
          <Plus size={15} /> Add Category
        </Button>
      </div>

      <div className="admin-card">
        <DataTable columns={columns} rows={categories} />
      </div>

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Category — ${editing.name}` : 'Add Category (Demo)'}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="cat-form" variant="primary" size="sm">
              {editing ? 'Save Category' : 'Create Category'}
            </Button>
          </>
        }
      >
        <form id="cat-form" onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label" htmlFor="cat-name">Category Name *</label>
            <input
              id="cat-name"
              className="form-input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="two-col-layout" style={{ gap: '12px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="cat-short">Department Badge</label>
              <input
                id="cat-short"
                className="form-input"
                value={form.shortLabel}
                onChange={(e) => setForm({ ...form, shortLabel: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="cat-sub">Display Subtitle</label>
              <input
                id="cat-sub"
                className="form-input"
                value={form.productCountLabel}
                onChange={(e) =>
                  setForm({ ...form, productCountLabel: e.target.value })
                }
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="cat-img">Thumbnail Preset</label>
            <select
              id="cat-img"
              className="shop-select"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            >
              {presetProductImages.map((img) => (
                <option key={img.label} value={img.url}>
                  {img.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="cat-desc">Description</label>
            <textarea
              id="cat-desc"
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteCategory(deleteTarget.id);
        }}
        title="Delete Category"
        message={`Remove category "${deleteTarget?.name}" from the demo storefront?`}
        confirmLabel="Delete Category"
      />
    </div>
  );
}
