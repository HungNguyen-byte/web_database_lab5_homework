import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { api } from "../api";

const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState({ items: [] });
  const [categories, setCategories] = useState([]);

  async function refreshCart() {
    try { setCart(await api.cart()); } catch {}
  }
  useEffect(() => { refreshCart(); api.categories().then(setCategories); }, []);

  const value = useMemo(() => ({
    cart,
    categories,
    addToCart: async ({ productId, variantSku, qty }) => {
      await api.cartAdd({ productId, variantSku, qty });
      await refreshCart();
    },
    updateQty: async (variantSku, qty) => {
      await api.cartUpdate({ variantSku, qty });
      await refreshCart();
    },
    removeItem: async (sku) => {
      await api.cartRemove(sku);
      await refreshCart();
    }
  }), [cart, categories]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
