import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const VALID_PAGES = [
  'home',
  'shop',
  'collections',
  'new-arrivals',
  'product',
  'wishlist',
  'cart',
  'about',
  'contact',
  'signin',
  'register',
];

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home', params: {} };
  const [pathPart, queryPart] = raw.split('?');
  const page = VALID_PAGES.includes(pathPart) ? pathPart : 'home';
  const params = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => {
      params[k] = v;
    });
  }
  return { page, params };
}

export function StoreProvider({ children }) {
  const [route, setRoute] = useState(parseHashRoute);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('bg_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('bg_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [demoUser, setDemoUser] = useState(() => {
    try {
      const saved = localStorage.getItem('bg_demo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('bg_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('bg_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (demoUser) {
        localStorage.setItem('bg_demo_user', JSON.stringify(demoUser));
      } else {
        localStorage.removeItem('bg_demo_user');
      }
    } catch {
      // ignore
    }
  }, [demoUser]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = useCallback((page, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const nextHash = qs ? `#/${page}?${qs}` : `#/${page}`;
    if (window.location.hash === nextHash) {
      setRoute({ page, params });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = nextHash;
    }
  }, []);

  const addToCart = useCallback(
    (product, options = {}) => {
      if (!product.inStock) {
        showToast('This item is currently out of stock.', 'error');
        return;
      }
      const size = options.size || product.sizes?.[0] || 'M';
      const color = options.color || product.colors?.[0]?.name || 'Default';
      const quantity = options.quantity || 1;

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.size === size &&
            item.color === color
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            key: `${product.id}-${size}-${color}`,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            size,
            color,
            quantity,
          },
        ];
      });
      showToast(`Added "${product.name}" to cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Item removed from cart', 'info');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed "${product?.name || 'Item'}" from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved "${product?.name || 'Item'}" to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 1999 ? 0 : 99;
  const cartTotal = cartSubtotal + shippingFee;

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        shippingFee,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        demoUser,
        setDemoUser,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
