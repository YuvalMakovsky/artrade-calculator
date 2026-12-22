import { useState, useEffect } from "react";

const HOT_LIST_KEY = "artrade_hot_list_v2";
const OLD_HOT_LIST_KEY = "artrade_hot_list_v1";

function createEntry(symbol, status = "at_support") {
  return {
    symbol: symbol.trim().toLowerCase(),
    status, // "watching" | "at_support" | "in_position"
    supportPrice: "",
    stopPrice: "",
    lastPrice: "",
    note: "",
    updatedAt: Date.now(),
  };
}

export function useHotList() {
  const [hotItems, setHotItems] = useState(() => {
    try {
      const savedV2 = localStorage.getItem(HOT_LIST_KEY);
      if (savedV2) return JSON.parse(savedV2);

      // Migrate seamlessly from v1 array of strings
      const savedV1 = localStorage.getItem(OLD_HOT_LIST_KEY);
      if (savedV1) {
        const parsed = JSON.parse(savedV1);
        if (Array.isArray(parsed)) {
          return parsed.map((sym) =>
            typeof sym === "string" ? createEntry(sym) : sym
          );
        }
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(HOT_LIST_KEY, JSON.stringify(hotItems));
  }, [hotItems]);

  const toggleHot = (symbol) => {
    const clean = symbol.trim().toLowerCase();
    if (!clean) return;
    setHotItems((prev) =>
      prev.some((item) => item.symbol === clean)
        ? prev.filter((item) => item.symbol !== clean)
        : [...prev, createEntry(clean)]
    );
  };

  const updateHotItem = (symbol, patch) => {
    const clean = symbol.trim().toLowerCase();
    setHotItems((prev) =>
      prev.map((item) =>
        item.symbol === clean
          ? { ...item, ...patch, updatedAt: Date.now() }
          : item
      )
    );
  };

  const isHot = (symbol) =>
    hotItems.some((item) => item.symbol === symbol.trim().toLowerCase());

  const clearHotList = () => setHotItems([]);

  return { hotItems, toggleHot, updateHotItem, isHot, clearHotList };
}
