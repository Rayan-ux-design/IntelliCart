import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface CartItem {
  productId: string;
  size: string;
  qty: number;
}

export interface FlyingItem {
  id: string;
  imageUrl: string;
  fromX: number;
  fromY: number;
}

interface CartContextType {
  cartItems: CartItem[];
  totalItems: number;
  addToCart: (productId: string, imageUrl: string, fromEl?: HTMLElement | null) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, delta: number) => void;
  flyingItems: FlyingItem[];
  cartBounce: number;
}

const CartContext = createContext<CartContextType>({
  cartItems: [],
  totalItems: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQty: () => {},
  flyingItems: [],
  cartBounce: 0,
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { productId: 'w1', size: 'M', qty: 1 },
    { productId: 'm1', size: 'L', qty: 1 },
  ]);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [cartBounce, setCartBounce] = useState(0);

  const addToCart = useCallback(
    (productId: string, imageUrl: string, fromEl?: HTMLElement | null) => {
      if (fromEl) {
        const rect = fromEl.getBoundingClientRect();
        const flyId = Math.random().toString(36).slice(2);
        setFlyingItems((prev) => [
          ...prev,
          { id: flyId, imageUrl, fromX: rect.left + rect.width / 2, fromY: rect.top + rect.height / 2 },
        ]);
        setTimeout(() => {
          setFlyingItems((prev) => prev.filter((f) => f.id !== flyId));
        }, 850);
      }

      setCartBounce((n) => n + 1);

      setCartItems((prev) => {
        const exists = prev.find((i) => i.productId === productId);
        if (exists) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { productId, size: 'M', qty: 1 }];
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQty = useCallback((productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const totalItems = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, totalItems, addToCart, removeFromCart, updateQty, flyingItems, cartBounce }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
