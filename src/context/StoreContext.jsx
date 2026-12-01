import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS } from '../data/catalog';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'kanika_cart_v1',
  WISHLIST: 'kanika_wishlist_v1',
  RECENTLY_VIEWED: 'kanika_recent_v1',
  RECENT_SEARCHES: 'kanika_searches_v1',
  USER: 'kanika_user_v1',
  ORDERS: 'kanika_orders_v1',
  ADDRESSES: 'kanika_addresses_v1',
  APPOINTMENTS: 'kanika_appointments_v1',
};

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    name: 'Ananya Sharma',
    phone: '+91 98204 51234',
    line1: '402 Sea Breeze Residency, Worli Sea Face',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400018',
    type: 'Home',
    isDefault: true,
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'KNK-2026-88412',
    date: '14 Nov 2026',
    status: 'Delivered',
    paymentMethod: 'UPI (GPay)',
    total: 46800,
    address: '402 Sea Breeze Residency, Worli Sea Face, Mumbai 400018',
    items: [
      {
        productId: 'kj-mng-001',
        name: 'Ananya Lotus Infinity Diamond Mangalsutra',
        image: '/images/cat-mangalsutra.jpg',
        price: 46800,
        quantity: 1,
        size: '18 Inch',
      },
    ],
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, ['kj-ear-001', 'kj-rng-001']));
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    readStorage(STORAGE_KEYS.RECENTLY_VIEWED, ['kj-ear-001', 'kj-pnd-001', 'kj-mng-001'])
  );
  const [recentSearches, setRecentSearches] = useState(() =>
    readStorage(STORAGE_KEYS.RECENT_SEARCHES, ['Kundan Choker', 'Solitaire Ring', 'Mangalsutra'])
  );
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS));
  const [addresses, setAddresses] = useState(() => readStorage(STORAGE_KEYS.ADDRESSES, DEFAULT_ADDRESSES));
  const [appointments, setAppointments] = useState(() => readStorage(STORAGE_KEYS.APPOINTMENTS, []));

  const [couponCode, setCouponCode] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
  }, [appointments]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((current) => (current && Date.now() - current.id >= 2700 ? null : current));
    }, 2800);
  };

  const addToCart = (product, quantity = 1, selectedSize = null) => {
    const size = selectedSize || (product.sizes && product.sizes[0]) || 'Standard';
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === product.id && item.size === size);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          sku: product.sku,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          metal: product.metal,
          purity: product.purity,
          goldWeight: product.goldWeight,
          size,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to your shopping bag`);
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
    showToast('Item removed from bag', 'info');
  };

  const updateCartQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
  };

  const toggleWishlist = (productId, productName = 'Jewellery piece') => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed from Wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved "${productName}" to Wishlist`);
      return [productId, ...prev];
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const moveWishlistToCart = (product) => {
    addToCart(product, 1);
    setWishlist((prev) => prev.filter((id) => id !== product.id));
  };

  const trackRecentlyViewed = (productId) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const addSearchTerm = (term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  const clearSearchHistory = () => setRecentSearches([]);

  const loginUser = (userData) => {
    setUser(userData);
    showToast(`Welcome back, ${userData.name}`);
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out securely', 'info');
  };

  const placeOrder = ({ address, paymentMethod, total, discount, items }) => {
    const newOrder = {
      id: `KNK-2026-${Math.floor(10000 + Math.random() * 89999)}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmed & Preparing Assay',
      paymentMethod,
      total,
      discount,
      address: `${address.line1}, ${address.city}, ${address.state} ${address.pincode}`,
      items: items.map((i) => ({
        productId: i.id,
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
        size: i.size,
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const addAddress = (addr) => {
    const newAddr = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [...prev, newAddr]);
    showToast('Delivery address saved');
    return newAddr;
  };

  const bookAppointment = (appt) => {
    const record = { ...appt, id: `APT-${Math.floor(1000 + Math.random() * 9000)}`, status: 'Confirmed' };
    setAppointments((prev) => [record, ...prev]);
    showToast('Appointment confirmed');
    return record;
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let couponDiscount = 0;
  if (couponCode === 'KANIKA500' && cartSubtotal >= 5000) couponDiscount = 500;
  if (couponCode === 'FESTIVE10' && cartSubtotal >= 25000) couponDiscount = Math.round(cartSubtotal * 0.1);
  if (couponCode === 'BRIDAL15' && cartSubtotal >= 100000) couponDiscount = Math.round(cartSubtotal * 0.15);

  const cartGrandTotal = Math.max(0, cartSubtotal - couponDiscount);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        couponCode,
        setCouponCode,
        couponDiscount,
        cartGrandTotal,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        wishlist,
        wishlistProducts,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        recentlyViewedProducts,
        trackRecentlyViewed,
        recentSearches,
        addSearchTerm,
        clearSearchHistory,
        user,
        loginUser,
        logoutUser,
        orders,
        placeOrder,
        addresses,
        addAddress,
        appointments,
        bookAppointment,
        quickViewProduct,
        setQuickViewProduct,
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
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
