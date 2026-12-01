import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { BRAND, getBrandStorageKey } from '../data/brand';
import type { CategoryId } from '../data/categories';
import { getProductById } from '../data/products';

export interface CartEntry {
  productId: string;
  variantId: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartEntry[];
  totalCartItems: number;
  cartSubtotal: number;
  addToCart: (productId: string, variantId: string, quantity?: number) => boolean;
  updateCartQuantity: (productId: string, variantId: string, nextQuantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;

  recentViewIds: string[];
  recordProductView: (productId: string) => void;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;

  activeCategory: CategoryId;
  setActiveCategory: (category: CategoryId) => void;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  activeStoryId: string | null;
  setActiveStoryId: (id: string | null) => void;

  activeArticleId: string | null;
  setActiveArticleId: (id: string | null) => void;

  isPreviewInfoOpen: boolean;
  setIsPreviewInfoOpen: (open: boolean) => void;

  hasOpenOverlay: boolean;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = getBrandStorageKey('cart_v1');
const RECENT_STORAGE_KEY = getBrandStorageKey('recent_views_v1');
const WISHLIST_STORAGE_KEY = getBrandStorageKey('wishlist_v1');

function readJsonStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartEntry[]>(() => {
    const stored = readJsonStorage<CartEntry[]>(CART_STORAGE_KEY, []);
    if (!Array.isArray(stored)) return [];
    return stored.filter((entry) => {
      const product = getProductById(entry.productId);
      const variant = product?.variants.find((v) => v.id === entry.variantId);
      return Boolean(product && variant && variant.stock > 0 && entry.quantity > 0);
    });
  });

  const [recentViewIds, setRecentViewIds] = useState<string[]>(() => {
    const stored = readJsonStorage<string[]>(RECENT_STORAGE_KEY, []);
    return Array.isArray(stored) ? stored.filter((id) => Boolean(getProductById(id))) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const stored = readJsonStorage<string[]>(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(stored) ? stored.filter((id) => Boolean(getProductById(id))) : [];
  });

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [isPreviewInfoOpen, setIsPreviewInfoOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentViewIds));
    } catch {
      // ignore storage quota failures
    }
  }, [recentViewIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota failures
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const addToCart = useCallback(
    (productId: string, variantId: string, quantity = 1): boolean => {
      const product = getProductById(productId);
      const variant = product?.variants.find((v) => v.id === variantId);
      if (!product || !variant || variant.stock <= 0) {
        showToast('این نسخه در حال حاضر موجود نیست.');
        return false;
      }

      let added = false;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.variantId === variantId
        );
        if (idx >= 0) {
          const currentQty = prev[idx].quantity;
          const nextQty = Math.min(variant.stock, currentQty + quantity);
          if (nextQty === currentQty) {
            return prev;
          }
          added = true;
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: nextQty };
          return next;
        }
        const safeQty = Math.min(variant.stock, Math.max(1, quantity));
        added = true;
        return [...prev, { productId, variantId, quantity: safeQty }];
      });

      if (added) {
        showToast(`به سبد خرید ${BRAND.shortPersianName} اضافه شد.`);
      } else {
        showToast('حداکثر موجودی این نسخه در سبد خرید شماست.');
      }
      return added;
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, variantId: string, nextQuantity: number) => {
      const product = getProductById(productId);
      const variant = product?.variants.find((v) => v.id === variantId);
      if (!product || !variant) return;

      setCart((prev) => {
        if (nextQuantity <= 0) {
          return prev.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          );
        }
        const clamped = Math.min(variant.stock, nextQuantity);
        return prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: clamped }
            : item
        );
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const recordProductView = useCallback((productId: string) => {
    if (!getProductById(productId)) return;
    setRecentViewIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('از فهرست علاقه‌مندی‌ها حذف شد.');
          return prev.filter((id) => id !== productId);
        }
        showToast('به علاقه‌مندی‌ها اضافه شد.');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const totalCartItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, entry) => {
      const product = getProductById(entry.productId);
      const variant = product?.variants.find((v) => v.id === entry.variantId);
      if (!variant) return sum;
      return sum + variant.price * entry.quantity;
    }, 0);
  }, [cart]);

  const hasOpenOverlay = Boolean(
    isCartOpen ||
      isSearchOpen ||
      isMobileMenuOpen ||
      activeStoryId ||
      activeArticleId ||
      isPreviewInfoOpen
  );

  const value: StoreContextValue = {
    cart,
    totalCartItems,
    cartSubtotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    recentViewIds,
    recordProductView,
    wishlistIds,
    toggleWishlist,
    activeCategory,
    setActiveCategory,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    activeStoryId,
    setActiveStoryId,
    activeArticleId,
    setActiveArticleId,
    isPreviewInfoOpen,
    setIsPreviewInfoOpen,
    hasOpenOverlay,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
