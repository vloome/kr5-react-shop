import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'shop-project-cart';

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '{}');
    if (!savedCart || typeof savedCart !== 'object' || Array.isArray(savedCart)) return {};

    return Object.fromEntries(
      Object.entries(savedCart).filter(([id, quantity]) => (
        /^\d+$/.test(id) && Number.isInteger(quantity) && quantity > 0
      )),
    );
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Корзина продолжает работать в памяти, если хранилище браузера недоступно.
    }
  }, [items]);

  function addProduct(product) {
    if (!product?.isAvailable) return;
    setItems((currentItems) => ({
      ...currentItems,
      [product.id]: (currentItems[product.id] || 0) + 1,
    }));
  }

  function setQuantity(productId, quantity) {
    const id = String(productId);
    if (quantity <= 0) {
      setItems((currentItems) => {
        const nextItems = { ...currentItems };
        delete nextItems[id];
        return nextItems;
      });
      return;
    }

    setItems((currentItems) => ({ ...currentItems, [id]: quantity }));
  }

  function removeProduct(productId) {
    setQuantity(productId, 0);
  }

  function clearCart() {
    setItems({});
  }

  const itemCount = Object.values(items).reduce((total, quantity) => total + quantity, 0);
  const value = { items, itemCount, addProduct, setQuantity, removeProduct, clearCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart должен использоваться внутри CartProvider.');
  return context;
}
