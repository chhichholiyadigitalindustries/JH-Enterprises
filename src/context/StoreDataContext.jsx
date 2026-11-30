import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { categories as initialCategories } from '../data/categories';
import { products as initialProducts } from '../data/products';
import {
  seedCoupons,
  seedCustomers,
  seedDealers,
  seedInventoryLogs,
  seedOrders,
  seedSettings,
} from '../data/adminSeedData';

const StoreDataContext = createContext(null);

const KEYS = {
  PRODUCTS: 'jh_demo_products_v1',
  CATEGORIES: 'jh_demo_categories_v1',
  ORDERS: 'jh_demo_orders_v1',
  CUSTOMERS: 'jh_demo_customers_v1',
  DEALERS: 'jh_demo_dealers_v1',
  COUPONS: 'jh_demo_coupons_v1',
  INVENTORY_LOGS: 'jh_demo_inventory_logs_v1',
  SETTINGS: 'jh_demo_settings_v1',
  ADMIN_AUTH: 'jh_demo_admin_auth_v1',
};

const defaultStockByProductId = {
  'jh-gan-65w': 85,
  'jh-gan-20w': 110,
  'jh-car-45w': 42,
  'jh-cable-100w': 120,
  'jh-cable-lightning': 64,
  'jh-earbuds-anc': 38,
  'jh-neckband': 52,
  'jh-powerbank-10k': 46,
  'jh-powerbank-20k': 28,
  'jh-cover-magsafe': 95,
  'jh-cover-clear': 74,
  'jh-glass-privacy': 88,
  'jh-glass-matte': 7,
  'jh-holder-desk': 34,
  'jh-smart-dock': 9,
};

function enrichInitialProduct(p, index) {
  const stockQty =
    typeof p.stockQuantity === 'number'
      ? p.stockQuantity
      : defaultStockByProductId[p.id] ?? (p.stockStatus === 'Low Stock' ? 8 : 50);

  return {
    ...p,
    sku: p.sku || `JH-SKU-${String(index + 101)}`,
    stockQuantity: stockQty,
    stockStatus:
      stockQty <= 0 ? 'Out of Stock' : stockQty <= 10 ? 'Low Stock' : 'In Stock',
    active: p.active !== undefined ? p.active : true,
    variants: p.variants || ['Standard Matte'],
  };
}

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function StoreDataProvider({ children }) {
  const [products, setProducts] = useState(() =>
    loadState(KEYS.PRODUCTS, initialProducts.map(enrichInitialProduct))
  );
  const [categories, setCategories] = useState(() =>
    loadState(KEYS.CATEGORIES, initialCategories)
  );
  const [orders, setOrders] = useState(() => loadState(KEYS.ORDERS, seedOrders));
  const [customers, setCustomers] = useState(() =>
    loadState(KEYS.CUSTOMERS, seedCustomers)
  );
  const [dealers, setDealers] = useState(() => loadState(KEYS.DEALERS, seedDealers));
  const [coupons, setCoupons] = useState(() => loadState(KEYS.COUPONS, seedCoupons));
  const [inventoryLogs, setInventoryLogs] = useState(() =>
    loadState(KEYS.INVENTORY_LOGS, seedInventoryLogs)
  );
  const [settings, setSettings] = useState(() =>
    loadState(KEYS.SETTINGS, seedSettings)
  );
  const [adminAuth, setAdminAuth] = useState(() =>
    loadState(KEYS.ADMIN_AUTH, {
      isAuthenticated: false,
      email: null,
      name: 'Demo Admin',
    })
  );

  const [adminToast, setAdminToast] = useState(null);

  useEffect(() => saveState(KEYS.PRODUCTS, products), [products]);
  useEffect(() => saveState(KEYS.CATEGORIES, categories), [categories]);
  useEffect(() => saveState(KEYS.ORDERS, orders), [orders]);
  useEffect(() => saveState(KEYS.CUSTOMERS, customers), [customers]);
  useEffect(() => saveState(KEYS.DEALERS, dealers), [dealers]);
  useEffect(() => saveState(KEYS.COUPONS, coupons), [coupons]);
  useEffect(() => saveState(KEYS.INVENTORY_LOGS, inventoryLogs), [inventoryLogs]);
  useEffect(() => saveState(KEYS.SETTINGS, settings), [settings]);
  useEffect(() => saveState(KEYS.ADMIN_AUTH, adminAuth), [adminAuth]);

  useEffect(() => {
    if (!adminToast) return;
    const t = setTimeout(() => setAdminToast(null), 2800);
    return () => clearTimeout(t);
  }, [adminToast]);

  const notifyAdmin = (message, tone = 'success') => {
    setAdminToast({ id: Date.now(), message, tone });
  };

  // Auth Actions
  const loginAdmin = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'admin@jhenterprises.demo' && password === 'JHDemo@2026') {
      const next = {
        isAuthenticated: true,
        email: 'admin@jhenterprises.demo',
        name: 'JH Admin (Demo)',
      };
      setAdminAuth(next);
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid demo credentials. Use admin@jhenterprises.demo / JHDemo@2026.',
    };
  };

  const logoutAdmin = () => {
    setAdminAuth({ isAuthenticated: false, email: null, name: 'Demo Admin' });
  };

  // Product CRUD (reflects immediately on Storefront!)
  const addProduct = (input) => {
    const stockQty = Math.max(0, Number(input.stockQuantity) || 0);
    const catObj =
      categories.find((c) => c.slug === input.categorySlug) || categories[0];
    const id = `jh-${slugify(input.name)}-${Date.now().toString().slice(-4)}`;
    const newProduct = {
      id,
      slug: slugify(input.name) || id,
      sku: input.sku?.trim() || `JH-SKU-${Date.now().toString().slice(-4)}`,
      name: input.name.trim(),
      category: catObj ? catObj.name : input.category || 'Smart Accessories',
      categorySlug: catObj ? catObj.slug : input.categorySlug || 'smart-accessories',
      brand: input.brand?.trim() || 'JH Enterprises',
      price: Number(input.price) || 0,
      originalPrice: Number(input.originalPrice) || Number(input.price) || 0,
      wholesalePrice: Number(input.wholesalePrice) || Math.round((Number(input.price) || 0) * 0.65),
      minimumOrderQuantity: Math.max(1, Number(input.minimumOrderQuantity) || 10),
      stockQuantity: stockQty,
      stockStatus:
        stockQty <= 0 ? 'Out of Stock' : stockQty <= 10 ? 'Low Stock' : 'In Stock',
      active: input.active !== undefined ? Boolean(input.active) : true,
      variants: Array.isArray(input.variants)
        ? input.variants
        : String(input.variants || 'Standard')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean),
      rating: 4.7,
      reviewCount: 1,
      images: [input.imageUrl, ...(input.secondaryImageUrl ? [input.secondaryImageUrl] : [])].filter(Boolean),
      shortDescription:
        input.shortDescription?.trim() ||
        (input.description || '').slice(0, 120) ||
        'Mobile accessory SKU added via Admin Demo.',
      description:
        input.description?.trim() ||
        'Mobile accessory SKU managed through the JH Enterprises Admin Demo.',
      specifications: {
        SKU: input.sku?.trim() || id.toUpperCase(),
        Brand: input.brand?.trim() || 'JH Enterprises',
        PackFormat: 'Demo Retail / Wholesale SKU',
      },
      featured: Boolean(input.featured),
      bestseller: Boolean(input.bestseller),
      tags: [catObj?.slug || 'accessory', 'admin-added'],
      isDemoData: true,
    };

    setProducts((prev) => [newProduct, ...prev]);
    notifyAdmin(`Added "${newProduct.name}" to catalog`);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const stockQty =
          updates.stockQuantity !== undefined
            ? Math.max(0, Number(updates.stockQuantity))
            : item.stockQuantity;
        const catObj = updates.categorySlug
          ? categories.find((c) => c.slug === updates.categorySlug)
          : null;

        const nextImages = updates.imageUrl
          ? [updates.imageUrl, ...(item.images?.slice(1) || [])]
          : item.images;

        const nextVariants =
          updates.variants !== undefined
            ? Array.isArray(updates.variants)
              ? updates.variants
              : String(updates.variants)
                  .split(',')
                  .map((v) => v.trim())
                  .filter(Boolean)
            : item.variants;

        return {
          ...item,
          ...updates,
          category: catObj ? catObj.name : updates.category || item.category,
          categorySlug: catObj ? catObj.slug : updates.categorySlug || item.categorySlug,
          price: updates.price !== undefined ? Number(updates.price) : item.price,
          originalPrice:
            updates.originalPrice !== undefined
              ? Number(updates.originalPrice)
              : item.originalPrice,
          wholesalePrice:
            updates.wholesalePrice !== undefined
              ? Number(updates.wholesalePrice)
              : item.wholesalePrice,
          minimumOrderQuantity:
            updates.minimumOrderQuantity !== undefined
              ? Math.max(1, Number(updates.minimumOrderQuantity))
              : item.minimumOrderQuantity,
          stockQuantity: stockQty,
          stockStatus:
            stockQty <= 0 ? 'Out of Stock' : stockQty <= 10 ? 'Low Stock' : 'In Stock',
          images: nextImages,
          variants: nextVariants,
        };
      })
    );
    notifyAdmin('Product updated and synced to storefront');
  };

  const deleteProduct = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (target) notifyAdmin(`Deleted "${target.name}"`, 'info');
  };

  // Inventory adjustment
  const adjustStock = (productId, delta, reason = 'Manual Admin Adjustment') => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;

    const prevQty = Number(target.stockQuantity) || 0;
    const nextQty = Math.max(0, prevQty + Number(delta));

    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              stockQuantity: nextQty,
              stockStatus:
                nextQty <= 0 ? 'Out of Stock' : nextQty <= 10 ? 'Low Stock' : 'In Stock',
            }
          : item
      )
    );

    const logEntry = {
      id: `inv-${Date.now()}`,
      sku: target.sku,
      productName: target.name,
      delta: nextQty - prevQty,
      previousStock: prevQty,
      newStock: nextQty,
      reason: reason.trim() || 'Manual Admin Adjustment',
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setInventoryLogs((prev) => [logEntry, ...prev]);
    notifyAdmin(`Stock updated for ${target.sku}: ${prevQty} → ${nextQty}`);
  };

  // Category CRUD
  const addCategory = (input) => {
    const slug = slugify(input.name);
    const newCat = {
      id: `cat-${slug}-${Date.now().toString().slice(-3)}`,
      slug,
      name: input.name.trim(),
      shortLabel: input.shortLabel?.trim() || 'Accessories',
      description: input.description?.trim() || 'Mobile accessory category.',
      image: input.image || initialCategories[0].image,
      productCountLabel: input.productCountLabel?.trim() || 'Curated SKUs',
    };
    setCategories((prev) => [...prev, newCat]);
    notifyAdmin(`Added category "${newCat.name}"`);
  };

  const updateCategory = (id, updates) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    notifyAdmin('Category updated');
  };

  const deleteCategory = (id) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    if (target) notifyAdmin(`Deleted category "${target.name}"`, 'info');
  };

  // Orders
  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: nextStatus } : ord))
    );
    notifyAdmin(`Order ${orderId} marked as ${nextStatus}`);
  };

  // Customers
  const toggleCustomerStatus = (customerId) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
          : c
      )
    );
    notifyAdmin('Customer account status updated');
  };

  // Dealers
  const updateDealerStatus = (dealerId, status) => {
    setDealers((prev) =>
      prev.map((d) => (d.id === dealerId ? { ...d, status } : d))
    );
    notifyAdmin(`Dealer application marked as ${status}`);
  };

  // Coupons
  const addCoupon = (input) => {
    const newCoupon = {
      id: `cpn-${Date.now()}`,
      code: input.code.trim().toUpperCase(),
      type: input.type || 'percent',
      value: Number(input.value) || 0,
      minOrder: Number(input.minOrder) || 0,
      expiry: input.expiry || '2027-03-31',
      active: Boolean(input.active),
      description: input.description?.trim() || 'Demo promotional offer',
      isDemoData: true,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    notifyAdmin(`Created coupon ${newCoupon.code}`);
  };

  const updateCoupon = (id, updates) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updates,
              code: updates.code ? updates.code.trim().toUpperCase() : c.code,
              value: updates.value !== undefined ? Number(updates.value) : c.value,
              minOrder:
                updates.minOrder !== undefined ? Number(updates.minOrder) : c.minOrder,
            }
          : c
      )
    );
    notifyAdmin('Coupon updated');
  };

  const deleteCoupon = (id) => {
    const target = coupons.find((c) => c.id === id);
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    if (target) notifyAdmin(`Deleted coupon ${target.code}`, 'info');
  };

  // Settings
  const updateSettings = (nextSettings) => {
    setSettings((prev) => ({ ...prev, ...nextSettings }));
    notifyAdmin('Store settings saved (Demo Mode)');
  };

  const resetDemoData = () => {
    setProducts(initialProducts.map(enrichInitialProduct));
    setCategories(initialCategories);
    setOrders(seedOrders);
    setCustomers(seedCustomers);
    setDealers(seedDealers);
    setCoupons(seedCoupons);
    setInventoryLogs(seedInventoryLogs);
    setSettings(seedSettings);
    notifyAdmin('All demo data reset to defaults');
  };

  // Storefront helpers (active products only!)
  const storefrontProducts = useMemo(
    () => products.filter((p) => p.active !== false),
    [products]
  );

  const featuredProducts = useMemo(
    () => storefrontProducts.filter((p) => p.featured),
    [storefrontProducts]
  );

  const bestsellerProducts = useMemo(
    () => storefrontProducts.filter((p) => p.bestseller),
    [storefrontProducts]
  );

  const getProductById = (idOrSlug) =>
    products.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;

  const filterStorefrontProducts = ({
    category = 'all',
    query = '',
    sort = 'featured',
  } = {}) => {
    const normalizedQuery = query.trim().toLowerCase();
    let list = storefrontProducts.filter((item) => {
      const matchesCategory =
        !category || category === 'all' || item.categorySlug === category;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        (item.shortDescription || '').toLowerCase().includes(normalizedQuery) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'bestsellers':
        return [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  };

  return (
    <StoreDataContext.Provider
      value={{
        // Storefront-compatible reactive collections
        products,
        storefrontProducts,
        featuredProducts,
        bestsellerProducts,
        categories,
        getProductById,
        filterStorefrontProducts,
        // Admin operational demo data
        orders,
        customers,
        dealers,
        coupons,
        inventoryLogs,
        settings,
        adminAuth,
        adminToast,
        dismissAdminToast: () => setAdminToast(null),
        notifyAdmin,
        // Actions
        loginAdmin,
        logoutAdmin,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        addCategory,
        updateCategory,
        deleteCategory,
        updateOrderStatus,
        toggleCustomerStatus,
        updateDealerStatus,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  const ctx = useContext(StoreDataContext);
  if (!ctx) throw new Error('useStoreData must be used within StoreDataProvider');
  return ctx;
}
