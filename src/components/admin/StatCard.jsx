export default function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          {label}
        </span>
        {Icon && (
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-primary-tint)',
              color: 'var(--color-primary)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Icon size={17} strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1.1 }}>
        {value}
      </div>
      {hint && (
        <span style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
          {hint}
        </span>
      )}
    </div>
  );
}
