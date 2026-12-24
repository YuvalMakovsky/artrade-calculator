import { useState, useEffect } from "react";

const RULES_KEY = "artrade_signal_rules_v3";

export const DEFAULT_RULES = {
  minIndexesForMarket: 2,
  minSectorsForMarket: 3,
  minSectorsWithIndex: 2,
  minStocksForSector: 3,
  minStocksWithSector: 2,
};

export function useSignalRules() {
  const [rules, setRules] = useState(() => {
    try {
      const saved = localStorage.getItem(RULES_KEY);
      return saved ? { ...DEFAULT_RULES, ...JSON.parse(saved) } : DEFAULT_RULES;
    } catch {
      return DEFAULT_RULES;
    }
  });

  useEffect(() => {
    localStorage.setItem(RULES_KEY, JSON.stringify(rules));
  }, [rules]);

  const updateRule = (key, value) => {
    setRules((prev) => ({
      ...prev,
      [key]: Math.max(1, Number(value) || 1),
    }));
  };

  const resetRules = () => setRules(DEFAULT_RULES);

  return { rules, updateRule, resetRules };
}
