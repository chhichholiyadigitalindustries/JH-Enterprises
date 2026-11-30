import { useState } from 'react';
import { demoAnalyticsByRange } from '../../data/adminSeedData';
import { formatINR } from '../../data/products';
import { useStoreData } from '../../context/StoreDataContext';
import { HorizontalBarList, SalesAreaChart } from '../../components/admin/AdminCharts';

export default function AdminReports() {
  const { categories, products } = useStoreData();
  const [range, setRange] = useState('30D');

  const series = demoAnalyticsByRange[range];

  const categoryPerformance = categories.slice(0, 6).map((cat, idx) => {
    const skuCount = products.filter((p) => p.categorySlug === cat.slug).length;
    const sampleVolume = (skuCount || 1) * (42 - idx * 4) * 450;
    return {
      label: cat.name,
      value: sampleVolume,
      color: idx % 2 === 0 ? '#2563EB' : '#101828',
    };
  });

  const productPerformance = products.slice(0, 6).map((p, idx) => ({
    label: p.name,
    value: Math.max(12, 68 - idx * 9),
    color: '#3B82F6',
  }));

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-head__title">Reports &amp; Analytics</h1>
          <p className="admin-page-head__sub">
            Sample visual reporting for sales, order volume, category mix, and SKU performance (DEMO DATA).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {['7D', '30D', '90D', '12M'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`shop-pill ${range === r ? 'shop-pill--active' : ''}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-equal-col">
        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Sales Over Time (Demo {range})</h2>
          </div>
          <SalesAreaChart data={series} metric="sales" />
        </div>

        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Orders Over Time (Demo {range})</h2>
          </div>
          <SalesAreaChart data={series} metric="orders" />
        </div>
      </div>

      <div className="admin-equal-col">
        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Category Performance (Sample Demo)</h2>
          </div>
          <HorizontalBarList
            items={categoryPerformance}
            formatValue={(v) => formatINR(v)}
          />
        </div>

        <div className="admin-card">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Product Unit Velocity (Sample Demo)</h2>
          </div>
          <HorizontalBarList
            items={productPerformance}
            formatValue={(v) => `${v} demo units`}
          />
        </div>
      </div>
    </div>
  );
}
