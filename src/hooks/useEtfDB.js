import { useState, useEffect } from "react";
import { DEFAULT_ETF_DB } from "../data/defaultEtfDB";

const STORAGE_KEY = "artrade_etf_db_v1";

export function useEtfDB() {
  const [etfDB, setEtfDB] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_ETF_DB;
    } catch {
      return DEFAULT_ETF_DB;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(etfDB));
  }, [etfDB]);

  const resetDB = () => {
    if (!window.confirm("Reset all sectors & stocks to defaults?")) return;
    setEtfDB(DEFAULT_ETF_DB);
  };

  return { etfDB, setEtfDB, resetDB };
}
