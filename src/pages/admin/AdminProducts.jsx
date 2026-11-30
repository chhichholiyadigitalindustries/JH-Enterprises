import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { presetProductImages } from '../../data/adminSeedData';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ProductImage from '../../components/common/ProductImage';

const emptyForm = {
  name: '',
  sku: '',
  categorySlug: 'chargers-adapters',
  brand: 'JH ProSeries',
  price: '',
  originalPrice: '',
  wholesalePrice: '',
  stockQuantity: '25',
  minimumOrderQuantity: '10',
  imageUrl: presetProductImages[0].url,
  description: '',
  variants: 'Matte Black, Space Gray',
  active: true,
  featured: true,
  bestseller: false,
};

export default function AdminProducts() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useStoreData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      openAddModal();
      const next = new URLSearchParams(searchParams);
      next.delete('new');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const openAddModal = () => {
    setEditingProduct(null);
    setForm({
      ...emptyForm,
      categorySlug: categories[0]?.slug || 'chargers-adapters',
      sku: `JH-SKU-${Math.floor(100 + Math.random() * 899)}`,
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name || '',
      sku: product.sku || '',
      categorySlug: product.categorySlug || categories[0]?.slug || 'chargers-adapters',
      brand: product.brand || '',
      price: String(product.price ?? ''),
      originalPrice: String(product.originalPrice ?? ''),
      wholesalePrice: String(product.wholesalePrice ?? ''),
      stockQuantity: String(product.stockQuantity ?? 0),
      minimumOrderQuantity: String(product.minimumOrderQuantity ?? 10),
      imageUrl: product.images?.[0] || presetProductImages[0].url,
      description: product.description || '',
      variants: (product.variants || ['Standard']).join(', '),
      active: product.active !== false,
      featured: Boolean(product.featured),
      bestseller: Boolean(product.bestseller),
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.sku.trim()) {
      setFormError('Product name and SKU are required.');
      return;
    }
    if (Number(form.price) <= 0 || Number(form.wholesalePrice) <= 0) {
      setFormError('Retail and wholesale prices must be greater than 0.');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, form);
    } else {
      addProduct(form);
    }
    setModalOpen(false);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q);
      const matchesCat =
        categoryFilter === 'all' || p.categorySlug === categoryFilter;
      const isActive = p.active !== false;
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && isActive) ||
        (statusFilter === 'inactive' && !isActive);
      return matchesQ && matchesCat && matchesStatus;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'stock-asc')
      list = [...list].sort((a, b) => a.stockQuantity - b.stockQuantity);
    return list;
  }, [products, query, categoryFilter, statusFilter, sortBy]);

  const columns = [
    {
      key: 'product',
      label: 'Product',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '220px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: '#F2F4F7', flexShrink: 0, border: '1px solid var(--color-border)' }}>
            <ProductImage src={row.images?.[0]} alt={row.name} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{row.name}</div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
              {row.sku} • {row.brand}
            </div>
          </div>
        </div>
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'price',
      label: 'Retail / Bulk',
      render: (row) => (
        <div className="tabular-nums">
          <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{formatINR(row.price)}</div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
            Bulk {formatINR(row.wholesalePrice)} (MOQ {row.minimumOrderQuantity})
          </div>
        </div>
      ),
    },
    {
      key: 'stockQuantity',
      label: 'Stock',
      render: (row) => (
        <span className="tabular-nums" style={{ fontWeight: 600 }}>
          {row.stockQuantity} units
        </span>
      ),
    },
    {
      key: 'active',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.active !== false ? 'success' : 'default'}>
          {row.active !== false ? 'Active' : 'Inactive'}
        </Badge>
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
            onClick={() => openEditModal(row)}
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
          <h1 className="admin-page-head__title">Product Management</h1>
          <p className="admin-page-head__sub">
            Changes sync immediately to the Storefront via shared demo state.
          </p>
        </div>
        <div className="admin-page-head__actions">
          <Button variant="primary" size="sm" onClick={openAddModal}>
            <Plus size={15} /> Add Product
          </Button>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', minWidth: '240px', flex: '1 1 240px', maxWidth: '340px' }}>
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
              placeholder="Search name, SKU, or brand..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="admin-toolbar__filters">
            <select
              className="shop-select"
              style={{ width: 'auto', minWidth: '155px' }}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              className="shop-select"
              style={{ width: 'auto', minWidth: '130px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>

            <select
              className="shop-select"
              style={{ width: 'auto', minWidth: '150px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Stock: Low to High</option>
            </select>
          </div>
        </div>

        <DataTable columns={columns} rows={filtered} />
      </div>

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProduct ? `Edit Product — ${editingProduct.name}` : 'Add New Product (Demo)'}
        size="lg"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="admin-product-form" variant="primary" size="sm">
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
          </>
        }
      >
        <form id="admin-product-form" onSubmit={handleSave}>
          <div className="two-col-layout" style={{ gap: '14px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="p-name">Product Name *</label>
              <input
                id="p-name"
                className="form-input"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. AeroCharge 35W Compact Adapter"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-sku">SKU *</label>
              <input
                id="p-sku"
                className="form-input"
                required
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                placeholder="e.g. JH-PWR-35W"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-cat">Category</label>
              <select
                id="p-cat"
                className="shop-select"
                value={form.categorySlug}
                onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-brand">Brand</label>
              <input
                id="p-brand"
                className="form-input"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-price">Retail Price (INR) *</label>
              <input
                id="p-price"
                type="number"
                min="1"
                className="form-input"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-orig">Original MRP (INR)</label>
              <input
                id="p-orig"
                type="number"
                min="0"
                className="form-input"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-ws">Wholesale Price (INR) *</label>
              <input
                id="p-ws"
                type="number"
                min="1"
                className="form-input"
                required
                value={form.wholesalePrice}
                onChange={(e) => setForm({ ...form, wholesalePrice: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-moq">MOQ (Units)</label>
              <input
                id="p-moq"
                type="number"
                min="1"
                className="form-input"
                value={form.minimumOrderQuantity}
                onChange={(e) =>
                  setForm({ ...form, minimumOrderQuantity: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-stock">Stock Quantity</label>
              <input
                id="p-stock"
                type="number"
                min="0"
                className="form-input"
                value={form.stockQuantity}
                onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-variants">Variants (comma-separated)</label>
              <input
                id="p-variants"
                className="form-input"
                value={form.variants}
                onChange={(e) => setForm({ ...form, variants: e.target.value })}
                placeholder="Matte Black, Silver"
              />
            </div>
          </div>

          <div className="two-col-layout" style={{ gap: '14px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="p-img-preset">Quick Studio Photo Preset</label>
              <select
                id="p-img-preset"
                className="shop-select"
                value={
                  presetProductImages.some((p) => p.url === form.imageUrl)
                    ? form.imageUrl
                    : ''
                }
                onChange={(e) => {
                  if (e.target.value) setForm({ ...form, imageUrl: e.target.value });
                }}
              >
                <option value="">Custom URL below</option>
                {presetProductImages.map((img) => (
                  <option key={img.label} value={img.url}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="p-img-url">Product Image URL</label>
              <input
                id="p-img-url"
                className="form-input"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://... or preset asset"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="p-desc">Product Description</label>
            <textarea
              id="p-desc"
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Key specs, packaging format, and usage notes..."
            />
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: 'var(--text-sm)' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Active (visible on storefront)
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on Homepage
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.bestseller}
                onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
              />
              Best Seller
            </label>
          </div>

          {formError && (
            <p style={{ color: 'var(--color-danger)', fontSize: 'var(--text-xs)', fontWeight: 600, marginTop: '12px' }}>
              {formError}
            </p>
          )}
        </form>
      </AdminModal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteProduct(deleteTarget.id);
        }}
        title="Delete Demo Product"
        message={`Remove "${deleteTarget?.name}" from both Admin and Storefront demo catalog?`}
        confirmLabel="Delete Product"
      />
    </div>
  );
}
