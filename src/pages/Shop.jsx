import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info, Search } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import ProductCard from '../components/common/ProductCard';
import QuickViewModal from '../components/common/QuickViewModal';
import Button from '../components/common/Button';
import './Pages.css';

export default function Shop() {
  const { categories, storefrontProducts, filterStorefrontProducts } = useStoreData();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const urlQuery = searchParams.get('q') || '';
  const urlSort = searchParams.get('sort') || 'featured';

  const [query, setQuery] = useState(urlQuery);
  const [sort, setSort] = useState(urlSort);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setSort(urlSort);
  }, [urlSort]);

  const filtered = useMemo(
    () => filterStorefrontProducts({ category: activeCategory, query, sort }),
    [activeCategory, query, sort, filterStorefrontProducts]
  );

  const handleCategoryChange = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="page-header__eyebrow">Catalogue</span>
          <h1 className="page-header__title">Mobile Accessories Shop</h1>
          <p className="page-header__subtitle">
            Browse chargers, braided cables, audio gear, protective covers, power
            banks, and display accessories.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="demo-banner">
            <Info size={16} color="var(--color-primary)" />
            <span>
              Phase 1 Demo Catalogue: Showing {filtered.length} sample SKUs with
              illustrative retail &amp; MOQ wholesale pricing.
            </span>
          </div>

          <div className="shop-toolbar">
            <div className="shop-filter-pills" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`shop-pill ${activeCategory === 'all' ? 'shop-pill--active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All ({storefrontProducts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`shop-pill ${
                    activeCategory === cat.slug ? 'shop-pill--active' : ''
                  }`}
                  onClick={() => handleCategoryChange(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="shop-controls-right">
              <div className="shop-search-box">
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
                  placeholder="Filter products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Filter catalogue"
                />
              </div>

              <select
                className="shop-select shop-sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="bestsellers">Sort: Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid-products">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="panel-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>
                No matching products found
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>
                Try clearing your search query or switching to All categories.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
