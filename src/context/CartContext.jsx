import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useStoreData } from './StoreDataContext';

const CartContext = createContext(null);
const STORAGE_KEY = 'jh_enterprises_demo_cart_v1';

export function CartProvider({ children }) {
  const { getProductById, coupons, settings } = useStoreData();
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [items]);

  const showToast = (message, type = 'cart') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = (productId, quantity = 1, variant = '') => {
    const product = getProductById(productId);
    if (!product || product.active === false) return;

    const chosenVariant = variant || product.variants?.[0] || '';
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && (item.variant || '') === chosenVariant
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && (item.variant || '') === chosenVariant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { id: product.id, variant: chosenVariant, quantity }];
    });

    showToast(`Added ${product.name} to cart`, 'cart');
  };

  const updateQuantity = (productId, quantity, variant = '') => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId && (item.variant || '') === variant
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId, variant = '') => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.id === productId && (item.variant || '') === variant)
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCouponCode('');
  };

  const detailedItems = useMemo(() => {
    return items
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product || product.active === false) return null;
        return {
          ...product,
          variant: entry.variant || '',
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [items, getProductById]);

  const itemCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = coupons.find(
      (c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase()
    );
    if (!found || !found.active || subtotal < (found.minOrder || 0)) return null;
    return found;
  }, [appliedCouponCode, coupons, subtotal]);

  const discountAmount = useMemo(() => {
    if (!activeCoupon || subtotal <= 0) return 0;
    if (activeCoupon.type === 'percent') {
      return Math.min(subtotal, Math.round((subtotal * activeCoupon.value) / 100));
    }
    return Math.min(subtotal, activeCoupon.value);
  }, [activeCoupon, subtotal]);

  const shippingFee = useMemo(() => {
    if (subtotal <= 0) return 0;
    const threshold = Number(settings?.freeShippingThreshold ?? 1999);
    const base = Number(settings?.shippingBaseFee ?? 99);
    return subtotal >= threshold ? 0 : base;
  }, [subtotal, settings]);

  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const applyCoupon = (rawCode) => {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) return { ok: false, error: 'Enter a coupon code.' };
    const found = coupons.find((c) => c.code.toUpperCase() === code);
    if (!found) return { ok: false, error: `Coupon "${code}" was not found.` };
    if (!found.active) return { ok: false, error: `Coupon "${code}" is currently inactive.` };
    if (found.expiry && new Date(found.expiry) < new Date('2026-12-01')) {
      return { ok: false, error: `Coupon "${code}" has expired.` };
    }
    if (subtotal < (found.minOrder || 0)) {
      return {
        ok: false,
        error: `Minimum order of ₹${found.minOrder} required for ${code}.`,
      };
    }
    setAppliedCouponCode(found.code);
    showToast(`Applied demo coupon ${found.code}`, 'cart');
    return { ok: true, coupon: found };
  };

  const removeCoupon = () => setAppliedCouponCode('');

  const value = {
    items: detailedItems,
    itemCount,
    subtotal,
    discountAmount,
    shippingFee,
    grandTotal,
    appliedCoupon: activeCoupon,
    applyCoupon,
    removeCoupon,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toast,
    showToast,
    dismissToast: () => setToast(null),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
