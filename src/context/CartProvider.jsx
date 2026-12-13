import { useState, useEffect } from 'react';
import { CartContext } from './cartContext.js';

const STORAGE_KEY = 'istore_cart';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const nextQty = Math.min((existing ? existing.qty : 0) + qty, product.stock);
      if (nextQty < 1) return prev;

      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: nextQty, stock: product.stock, price: product.sellPrice } : i,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.sellPrice,
          stock: product.stock,
          qty: nextQty,
        },
      ];
    });
  };

  const setQty = (id, qty) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) } : i)),
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addItem, setQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
