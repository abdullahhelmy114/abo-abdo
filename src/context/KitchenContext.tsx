"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MENU_ITEMS } from "@/data/menu";
import { TRANSLATIONS } from "@/data/translations";
import { calculateCartSubtotal } from "@/lib/booking";
import { CartItem, CategoryId, Language } from "@/types/kitchen";

interface KitchenContextValue {
  lang: Language;
  dir: "rtl" | "ltr";
  t: (typeof TRANSLATIONS)[Language];
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  cart: CartItem[];
  totalItemsCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (params: {
    menuItemId: string;
    quantity?: number;
    extraPieces?: number;
    variantId?: string;
  }) => void;
  updateCartQuantity: (cartKey: string, nextQty: number) => void;
  updateCartExtraPieces: (cartKey: string, nextExtra: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  activeMenuFilter: "all" | CategoryId;
  setActiveMenuFilter: (filter: "all" | CategoryId) => void;
}

const KitchenContext = createContext<KitchenContextValue | null>(null);

const LANG_STORAGE_KEY = "abo_abdo_lang";
const CART_STORAGE_KEY = "abo_abdo_cart_v2";

export function KitchenProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeMenuFilter, setActiveMenuFilter] = useState<"all" | CategoryId>(
    "all"
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
        if (savedLang === "ar" || savedLang === "tr") {
          setLangState(savedLang);
        }
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) {
            const validItems = parsed.filter((item: CartItem) =>
              MENU_ITEMS.some((m) => m.id === item?.menuItemId)
            );
            setCart(validItems);
          }
        }
      } catch {
        // Ignore storage access errors
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = TRANSLATIONS[lang].metaTitle;
    if (hydrated) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors
      }
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  const setLanguage = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLangState((prev) => (prev === "ar" ? "tr" : "ar"));
  }, []);

  const addToCart = useCallback(
    ({
      menuItemId,
      quantity = 1,
      extraPieces = 0,
      variantId,
    }: {
      menuItemId: string;
      quantity?: number;
      extraPieces?: number;
      variantId?: string;
    }) => {
      const cartKey = variantId ? `${menuItemId}::${variantId}` : menuItemId;
      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
            extraPieces: updated[existingIndex].extraPieces + extraPieces,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            menuItemId,
            quantity,
            extraPieces,
            variantId,
          },
        ];
      });
    },
    []
  );

  const updateCartQuantity = useCallback((cartKey: string, nextQty: number) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((item) => item.cartKey !== cartKey);
      }
      return prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQty } : item
      );
    });
  }, []);

  const updateCartExtraPieces = useCallback(
    (cartKey: string, nextExtra: number) => {
      const safeExtra = Math.max(0, nextExtra);
      setCart((prev) =>
        prev.map((item) =>
          item.cartKey === cartKey ? { ...item, extraPieces: safeExtra } : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalItemsCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => calculateCartSubtotal(cart), [cart]);

  const value = useMemo<KitchenContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t: TRANSLATIONS[lang],
      toggleLanguage,
      setLanguage,
      cart,
      totalItemsCount,
      cartSubtotal,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateCartQuantity,
      updateCartExtraPieces,
      removeFromCart,
      clearCart,
      activeMenuFilter,
      setActiveMenuFilter,
    }),
    [
      lang,
      toggleLanguage,
      setLanguage,
      cart,
      totalItemsCount,
      cartSubtotal,
      isCartOpen,
      addToCart,
      updateCartQuantity,
      updateCartExtraPieces,
      removeFromCart,
      clearCart,
      activeMenuFilter,
    ]
  );

  return (
    <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>
  );
}

export function useKitchen() {
  const ctx = useContext(KitchenContext);
  if (!ctx) {
    throw new Error("useKitchen must be used inside KitchenProvider");
  }
  return ctx;
}
