import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('shopnova_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shopnova_cart', JSON.stringify(items));
  }, [items]);

  function addToCart(product) {
    const pid = product.id ?? product._id?.toString();
    if (!pid) return;

    const stock = product.stock;
    const existing = items.find((i) => (i.id ?? i._id?.toString()) === pid);
    const currentQty = existing ? existing.quantity : 0;

    if (stock != null && currentQty >= stock) {
      toast.error(`Sorry, only ${stock} item${stock === 1 ? '' : 's'} available`);
      return;
    }

    setItems((prev) => {
      const ex = prev.find((i) => (i.id ?? i._id?.toString()) === pid);
      if (ex) {
        return prev.map((i) =>
          (i.id ?? i._id?.toString()) === pid ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, id: pid, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const item = items.find((i) => i.id === productId);
    if (item?.stock != null && quantity > item.stock) {
      toast.error(`Sorry, only ${item.stock} item${item.stock === 1 ? '' : 's'} available`);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === productId ? { ...i, quantity } : i))
    );
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((i) => i.id !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, updateQuantity, removeFromCart, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
