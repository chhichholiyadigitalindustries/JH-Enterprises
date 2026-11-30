import { useState } from 'react';
import { formatINR } from '../../data/products';

export function SalesAreaChart({ data, metric = 'sales', height = 220 }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  if (!data || data.length === 0) return null;

  const width = 620;
  const padL = 16;
  const padR = 16;
  const padT = 20;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const maxVal = Math.max(...data.map((d) => d[metric]), 1);
  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? padL + innerW / 2
        : padL + (i / (data.length - 1)) * innerW;
    const y = padT + innerH - (d[metric] / maxVal) * (innerH * 0.88);
    return { ...d, x, y };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    padT + innerH
  } L ${points[0].x} ${padT + innerH} Z`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {activePoint && (
        <div
          className="tabular-nums"
          style={{
            position: 'absolute',
            top: 0,
            right: 4,
            padding: '4px 10px',
            borderRadius: 'var(--radius-xs)',
            backgroundColor: 'var(--color-navy)',
            color: '#FFFFFF',
            fontSize: '11.5px',
            fontWeight: 600,
            pointerEvents: 'none',
          }}
        >
          {activePoint.label}:{' '}
          {metric === 'sales'
            ? formatINR(activePoint.sales)
            : `${activePoint.orders} demo orders`}
        </div>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label={`Demo ${metric} chart`}
      >
        <defs>
          <linearGradient id="jhChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((t) => {
          const gy = padT + innerH * (1 - t);
          return (
            <line
              key={t}
              x1={padL}
              x2={width - padR}
              y1={gy}
              y2={gy}
              stroke="#E5E7EB"
              strokeDasharray="4 4"
            />
          );
        })}

        <path d={areaPath} fill="url(#jhChartFill)" />
        <path
          d={linePath}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((pt, idx) => (
          <g key={pt.label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoveredIdx === idx ? 6 : 4}
              fill={hoveredIdx === idx ? '#2563EB' : '#FFFFFF'}
              stroke="#2563EB"
              strokeWidth="2.5"
              style={{ cursor: 'pointer', transition: 'all 120ms ease' }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
            <text
              x={pt.x}
              y={height - 10}
              textAnchor="middle"
              fill="#667085"
              fontSize="11.5"
              fontFamily="Inter, sans-serif"
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HorizontalBarList({ items, formatValue = (v) => v }) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {items.map((item) => {
        const pct = Math.max(4, Math.round((item.value / max) * 100));
        return (
          <div key={item.label}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 'var(--text-xs)',
                marginBottom: '5px',
                gap: '10px',
              }}
            >
              <span style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
                {item.label}
              </span>
              <span className="tabular-nums" style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>
                {formatValue(item.value)}
              </span>
            </div>
            <div
              style={{
                height: '8px',
                borderRadius: '9999px',
                backgroundColor: '#F2F4F7',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: '9999px',
                  backgroundColor: item.color || 'var(--color-primary)',
                  transition: 'width 300ms ease',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
