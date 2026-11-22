/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products } from "../types/products";

export type CartItem = {
  slug: string;
  size: string | null;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (slug: string, size: string | null, quantity?: number) => void;
  updateQuantity: (slug: string, size: string | null, quantity: number) => void;
  removeItem: (slug: string, size: string | null) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const STORAGE_KEY = "sacim-cart";

const CartContext = createContext<CartContextValue | null>(null);

const isSame = (a: CartItem, slug: string, size: string | null) =>
  a.slug === slug && a.size === size;

function loadCart(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: CartItem[] = JSON.parse(raw);
    // descarta itens inválidos ou de produtos que não existem mais
    return parsed.filter(
      (i) =>
        products.some((p) => p.slug === i.slug) &&
        Number.isInteger(i.quantity) &&
        i.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // armazenamento indisponível: carrinho fica só em memória
    }
  }, [items]);

  const addItem = useCallback(
    (slug: string, size: string | null, quantity = 1) => {
      if (quantity < 1) return;
      setItems((prev) =>
        prev.some((i) => isSame(i, slug, size))
          ? prev.map((i) =>
              isSame(i, slug, size)
                ? { ...i, quantity: i.quantity + quantity }
                : i,
            )
          : [...prev, { slug, size, quantity }],
      );
    },
    [],
  );

  const updateQuantity = useCallback(
    (slug: string, size: string | null, quantity: number) => {
      if (quantity < 1) return;
      setItems((prev) =>
        prev.map((i) => (isSame(i, slug, size) ? { ...i, quantity } : i)),
      );
    },
    [],
  );

  const removeItem = useCallback((slug: string, size: string | null) => {
    setItems((prev) => prev.filter((i) => !isSame(i, slug, size)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce((sum, i) => {
      const product = products.find((p) => p.slug === i.slug);
      return sum + (product ? product.price * i.quantity : 0);
    }, 0);
    return {
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      totalPrice,
    };
  }, [items, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de <CartProvider>");
  return ctx;
}
