import { useState, useEffect } from "react";

const RULES_KEY = "artrade_signal_rules_v1";

export const DEFAULT_RULES = {
  indexesRule: { enabled: true, minIndexes: 2 },
  sectorStocksRule: { enabled: true, minStocks: 3 },
  sectorPlusStocksRule: { enabled: true, minStocks: 2 },
  tripleConfluenceRule: { enabled: true, minIndexes: 1, minStocks: 1 },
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

  const updateRule = (ruleKey, patch) => {
    setRules((prev) => ({
      ...prev,
      [ruleKey]: { ...prev[ruleKey], ...patch },
    }));
  };

  const resetRules = () => setRules(DEFAULT_RULES);

  return { rules, updateRule, resetRules };
}
