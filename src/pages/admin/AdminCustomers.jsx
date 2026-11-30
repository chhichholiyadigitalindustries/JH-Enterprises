import { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import DataTable from '../../components/admin/DataTable';
import AdminModal from '../../components/admin/AdminModal';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

export default function AdminCustomers() {
  const { customers, orders, toggleCustomerStatus } = useStoreData();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const enrichedCustomers = useMemo(() => {
    return customers.map((cust) => {
      const custOrders = orders.filter((o) => o.customerId === cust.id);
      const totalSpent = custOrders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((s, o) => s + o.total, 0);
      return {
        ...cust,
        orderCount: custOrders.length,
        totalSpent,
        history: custOrders,
      };
    });
  }, [customers, orders]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedCustomers.filter((c) => {
      const matchesQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      return matchesQ && matchesStatus;
    });
  }, [enrichedCustomers, query, statusFilter]);

  const activeCustomer = selectedCustomer
    ? enrichedCustomers.find((c) => c.id === selectedCustomer.id) || selectedCustomer
    : null;

  const columns = [
    {
      key: 'name',
      label: 'Customer (Demo)',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--color-navy)' }}>{row.name}</strong>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
            {row.accountType}
          </div>
        </div>
      ),
    },
    {
      key: 'contact',
      label: 'Contact Details (Demo)',
      render: (row) => (
        <div style={{ fontSize: 'var(--text-xs)' }}>
          <div>{row.email}</div>
          <div style={{ color: 'var(--color-text-muted)' }}>{row.phone}</div>
        </div>
      ),
    },
    { key: 'city', label: 'Location' },
    {
      key: 'orderCount',
      label: 'Demo Orders',
      render: (row) => <strong className="tabular-nums">{row.orderCount}</strong>,
    },
    {
      key: 'totalSpent',
      label: 'Demo Spend',
      render: (row) => (
        <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-navy)' }}>
          {formatINR(row.totalSpent)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Account Status',
      render: (row) => (
        <Badge variant={row.status === 'Active' ? 'success' : 'warning'}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Profile',
      render: (row) => (
        <button
          type="button"
          className="admin-icon-btn"
          style={{ width: '32px', height: '32px' }}
          onClick={() => setSelectedCustomer(row)}
          aria-label={`View ${row.name}`}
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
          <h1 className="admin-page-head__title">Customer Directory</h1>
          <p className="admin-page-head__sub">
            Sample retail and trade buyer profiles (DEMO DATA — placeholder contact records).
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
              placeholder="Search customer, email, or city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="shop-select"
            style={{ width: 'auto', minWidth: '150px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Account Status</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <DataTable columns={columns} rows={filtered} />
      </div>

      <AdminModal
        isOpen={Boolean(activeCustomer)}
        onClose={() => setSelectedCustomer(null)}
        title={`Customer Profile (Demo) — ${activeCustomer?.name || ''}`}
        footer={
          activeCustomer && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleCustomerStatus(activeCustomer.id)}
              >
                {activeCustomer.status === 'Active'
                  ? 'Suspend Demo Account'
                  : 'Reactivate Account'}
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedCustomer(null)}>
                Done
              </Button>
            </>
          )
        }
      >
        {activeCustomer && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="two-col-layout" style={{ gap: '12px', fontSize: 'var(--text-sm)' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>
                  Email (Demo)
                </span>
                <strong>{activeCustomer.email}</strong>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>
                  Phone (Demo)
                </span>
                <strong>{activeCustomer.phone}</strong>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>
                  City / State
                </span>
                <span>{activeCustomer.city}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>
                  Account Type &amp; Status
                </span>
                <Badge variant={activeCustomer.status === 'Active' ? 'success' : 'warning'}>
                  {activeCustomer.accountType} • {activeCustomer.status}
                </Badge>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '14px' }}>
              <h3 style={{ fontSize: 'var(--text-sm)', marginBottom: '10px' }}>
                Demo Purchase History ({activeCustomer.history?.length || 0})
              </h3>
              {!activeCustomer.history || activeCustomer.history.length === 0 ? (
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  No sample orders linked to this customer profile.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {activeCustomer.history.map((ord) => (
                    <div
                      key={ord.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        fontSize: 'var(--text-xs)',
                      }}
                    >
                      <div>
                        <strong style={{ color: 'var(--color-navy)' }}>{ord.id}</strong>
                        <span style={{ marginLeft: '8px', color: 'var(--color-text-muted)' }}>
                          {ord.date}
                        </span>
                      </div>
                      <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Badge variant="default">{ord.status}</Badge>
                        <strong>{formatINR(ord.total)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
