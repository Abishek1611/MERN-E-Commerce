import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopnest_cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shopnest_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product === product._id);
      if (existing) {
        toast.success('Cart updated');
        return prev.map((i) =>
          i.product === product._id
            ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
            : i
        );
      }
      toast.success('Added to cart');
      return [
        ...prev,
        {
          product: product._id,
          name: product.name,
          image: product.images?.[0] || '',
          price: product.price,
          stock: product.stock,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((i) => i.product !== productId));
    toast.success('Removed from cart');
  };

  const updateQty = (productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((i) =>
        i.product === productId
          ? { ...i, quantity: Math.min(quantity, i.stock) }
          : i
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const totals = useMemo(() => {
    const itemsPrice = cartItems.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    const shippingPrice = itemsPrice > 999 || itemsPrice === 0 ? 0 : 49;
    const taxPrice = Math.round(itemsPrice * 0.05 * 100) / 100;
    const totalPrice =
      Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100;
    return { itemsPrice, shippingPrice, taxPrice, totalPrice };
  }, [cartItems]);

  const cartCount = cartItems.reduce((n, i) => n + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totals,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
