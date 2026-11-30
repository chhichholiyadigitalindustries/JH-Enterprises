import { createContext, useContext, useEffect, useState } from 'react';
import { useStoreData } from './StoreDataContext';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'jh_enterprises_demo_wishlist_v1';

export function WishlistProvider({ children }) {
  const { getProductById } = useStoreData();
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  const isWishlisted = (productId) => wishlistIds.includes(productId);

  const toggleWishlist = (productId) => {
    const product = getProductById(productId);
    if (!product) return false;
    let added = false;
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        added = false;
        return prev.filter((id) => id !== product.id);
      }
      added = true;
      return [...prev, product.id];
    });
    return added;
  };

  const removeFromWishlist = (productId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  };

  const wishlistProducts = wishlistIds
    .map((id) => getProductById(id))
    .filter(Boolean);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        wishlistCount: wishlistProducts.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
