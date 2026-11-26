import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const INITIAL_CART = [
  {
    id: 'prod-101',
    name: 'Fresh Royal Gala Apple',
    price: 120.0,
    unit: 'kg',
    quantity: 2,
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop'
  },
  {
    id: 'prod-102',
    name: 'Farm Fresh Pure Milk',
    price: 60.0,
    unit: 'liter',
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop'
  },
  {
    id: 'prod-103',
    name: 'Whole Wheat Sandwich Bread',
    price: 45.0,
    unit: 'pack',
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop'
  }
];

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('safecart_items');
    return saved ? JSON.parse(saved) : INITIAL_CART;
  });
  const [savedForLater, setSavedForLater] = useState([]);
  const [wishlist, setWishlist] = useState(['prod-101', 'prod-104']);
  const [coupon, setCoupon] = useState({ code: 'SAFECART30', discountAmount: 30 });

  useEffect(() => {
    localStorage.setItem('safecart_items', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const saveForLater = (product) => {
    removeFromCart(product.id);
    setSavedForLater((prev) => [...prev, product]);
  };

  const moveToCart = (product) => {
    setSavedForLater((prev) => prev.filter((p) => p.id !== product.id));
    addToCart(product, 1);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'SAFECART30') {
      setCoupon({ code: 'SAFECART30', discountAmount: 30 });
      return { success: true, message: 'Coupon SAFECART30 applied! Saved ₹30' };
    }
    if (cleanCode === 'FRESH50') {
      setCoupon({ code: 'FRESH50', discountAmount: 50 });
      return { success: true, message: 'Coupon FRESH50 applied! Saved ₹50' };
    }
    return { success: false, message: 'Invalid coupon code. Try SAFECART30 or FRESH50' };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = coupon ? Math.min(coupon.discountAmount, subtotal) : 0;
  const deliveryFee = subtotal > 500 || items.length === 0 ? 0 : 20;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        savedForLater,
        wishlist,
        coupon,
        subtotal,
        discount,
        deliveryFee,
        total,
        totalItemCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        saveForLater,
        moveToCart,
        toggleWishlist,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
