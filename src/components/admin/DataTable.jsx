import './DataTable.css';

export default function DataTable({
  columns,
  rows,
  keyField = 'id',
  emptyTitle = 'No matching records',
  emptyDescription = 'Adjust your search or filters to view results.',
  loading = false,
}) {
  if (loading) {
    return (
      <div className="admin-table-wrap">
        <div className="admin-table__skeleton">
          <div className="admin-skeleton-bar" style={{ width: '100%' }} />
          <div className="admin-skeleton-bar" style={{ width: '92%' }} />
          <div className="admin-skeleton-bar" style={{ width: '96%' }} />
        </div>
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <div className="admin-table-wrap">
        <div className="admin-table__empty">
          <strong style={{ display: 'block', color: 'var(--color-navy)', marginBottom: '4px' }}>
            {emptyTitle}
          </strong>
          <span>{emptyDescription}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.headerStyle}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row[keyField] || idx}>
              {columns.map((col) => (
                <td key={col.key} style={col.cellStyle}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
