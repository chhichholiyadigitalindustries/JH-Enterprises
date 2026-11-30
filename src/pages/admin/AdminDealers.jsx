import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Badge from '../../components/common/Badge';

export default function AdminDealers() {
  const { dealers, updateDealerStatus } = useStoreData();
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [rejectTarget, setRejectTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dealers.filter((d) => {
      const matchesTab = tab === 'All' || d.status === tab;
      const matchesQ =
        !q ||
        d.businessName.toLowerCase().includes(q) ||
        d.gstin.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q);
      return matchesTab && matchesQ;
    });
  }, [dealers, tab, query]);

  const badgeVariant = (status) => {
    if (status === 'Approved') return 'success';
    if (status === 'Pending') return 'warning';
    return 'default';
  };

  const columns = [
    {
      key: 'businessName',
      label: 'Business Name (Demo)',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--color-navy)' }}>{row.businessName}</strong>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
            {row.city} • Est. {row.monthlyEstimate}
          </div>
        </div>
      ),
    },
    {
      key: 'gstin',
      label: 'GSTIN (Sample)',
      render: (row) => <code>{row.gstin}</code>,
    },
    {
      key: 'contact',
      label: 'Contact (Demo)',
      render: (row) => (
        <div style={{ fontSize: 'var(--text-xs)' }}>
          <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{row.contactPerson}</div>
          <div style={{ color: 'var(--color-text-muted)' }}>{row.phone}</div>
          <div style={{ color: 'var(--color-text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    { key: 'appliedDate', label: 'Applied' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge variant={badgeVariant(row.status)}>{row.status}</Badge>,
    },
    {
      key: 'actions',
      label: 'Decision',
      render: (row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          {row.status !== 'Approved' && (
            <button
              type="button"
              className="jh-btn jh-btn--primary jh-btn--sm"
              style={{ height: '30px', padding: '0 10px' }}
              onClick={() => updateDealerStatus(row.id, 'Approved')}
            >
              <Check size={13} /> Approve
            </button>
          )}
          {row.status !== 'Rejected' && (
            <button
              type="button"
              className="jh-btn jh-btn--outline jh-btn--sm"
              style={{ height: '30px', padding: '0 10px', color: 'var(--color-danger)' }}
              onClick={() => setRejectTarget(row)}
            >
              <X size={13} /> Reject
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Wholesale Dealer Management</h1>
          <p className="admin-page-head__sub">
            Review sample dealer applications, GSTIN placeholders, and approved wholesale accounts (DEMO DATA).
          </p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="shop-filter-pills">
            {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
              <button
                key={st}
                type="button"
                className={`shop-pill ${tab === st ? 'shop-pill--active' : ''}`}
                onClick={() => setTab(st)}
              >
                {st} ({st === 'All' ? dealers.length : dealers.filter((d) => d.status === st).length})
              </button>
            ))}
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
              placeholder="Search business or GSTIN..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <DataTable columns={columns} rows={filtered} />
      </div>

      <ConfirmDialog
        isOpen={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        onConfirm={() => {
          if (rejectTarget) updateDealerStatus(rejectTarget.id, 'Rejected');
        }}
        title="Reject Dealer Application"
        message={`Mark wholesale dealer application for "${rejectTarget?.businessName}" as Rejected?`}
        confirmLabel="Reject Application"
      />
    </div>
  );
}
