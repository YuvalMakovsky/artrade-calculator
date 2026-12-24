import { useState, useEffect } from "react";
import { sanitizeDecimal, formatNumber } from "../utils/math";

const DEFAULT_EQUITY = 4845;
const DEFAULT_RISK = 25;
const EQUITY_STORAGE_KEY = "artrade_equity_v1";

export function useCalculator() {
  const [equity, setEquity] = useState(() => {
    try {
      const saved = localStorage.getItem(EQUITY_STORAGE_KEY);
      if (saved !== null && saved !== "") {
        const parsed = parseFloat(saved);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_EQUITY;
  });

  const [activeEquity, setActiveEquity] = useState(false);
  const [trigger, setTrigger] = useState("");
  const [stopVal, setStopVal] = useState("");
  const [stopPercent, setStopPercent] = useState("");
  const [risk, setRisk] = useState(DEFAULT_RISK);
  const [shares, setShares] = useState("");
  const [manualShares, setManualShares] = useState(false);

  // Profit calculator state
  const [profitTrigger, setProfitTrigger] = useState("");
  const [targetProfit, setTargetProfit] = useState("");
  const [profitShares, setProfitShares] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(EQUITY_STORAGE_KEY, String(equity));
    } catch {
      // ignore storage errors
    }
  }, [equity]);

  const triggerNum = parseFloat(trigger);
  const stopNum = parseFloat(stopVal);
  const riskNum = parseFloat(risk);
  const equityNum = parseFloat(equity);
  const sharesNum = parseFloat(shares);

  const validDiff =
    Number.isFinite(triggerNum) &&
    Number.isFinite(stopNum) &&
    triggerNum !== stopNum;

  useEffect(() => {
    if (manualShares) return;
    if (validDiff && Number.isFinite(riskNum)) {
      const calcShares = Math.floor(riskNum / (triggerNum - stopNum));
      setShares(Number.isFinite(calcShares) ? String(calcShares) : "");
    } else {
      setShares("");
    }
  }, [triggerNum, stopNum, riskNum, validDiff, manualShares]);

  // One-way sync: Main Calculator -> Quick Profit
  useEffect(() => {
    setProfitTrigger(trigger);
  }, [trigger]);

  useEffect(() => {
    setProfitShares(shares);
  }, [shares]);

  const position =
    Number.isFinite(sharesNum) && Number.isFinite(triggerNum)
      ? Math.floor(sharesNum * triggerNum)
      : "";

  const tradeNotValid =
    position !== "" && (position > equityNum || position < 0 || sharesNum < 0);

  const diff = validDiff ? triggerNum - stopNum : NaN;
  const targets = {
    first: Number.isFinite(diff) ? formatNumber(triggerNum + diff) : "",
    second: Number.isFinite(diff) ? formatNumber(triggerNum + 2 * diff) : "",
    third: Number.isFinite(diff) ? formatNumber(triggerNum + 3 * diff) : "",
    fourth: Number.isFinite(diff) ? formatNumber(triggerNum + 4 * diff) : "",
  };

  const handleTriggerChange = (value) => {
    const val = sanitizeDecimal(value);
    setManualShares(false);
    setTrigger(val);
    const t = parseFloat(val);
    const sp = parseFloat(stopPercent);
    if (Number.isFinite(t) && Number.isFinite(sp) && t > 0) {
      setStopVal(formatNumber(t - (t * sp) / 100));
    }
  };

  const handleStopValChange = (value) => {
    const val = sanitizeDecimal(value);
    setManualShares(false);
    setStopVal(val);
    const s = parseFloat(val);
    if (Number.isFinite(triggerNum) && triggerNum > 0 && Number.isFinite(s)) {
      setStopPercent(formatNumber(((triggerNum - s) / triggerNum) * 100));
    } else {
      setStopPercent("");
    }
  };

  const handleStopPercentChange = (value) => {
    const val = sanitizeDecimal(value);
    setManualShares(false);
    setStopPercent(val);
    const sp = parseFloat(val);
    if (Number.isFinite(triggerNum) && triggerNum > 0 && Number.isFinite(sp)) {
      setStopVal(formatNumber(triggerNum - (triggerNum * sp) / 100));
    } else {
      setStopVal("");
    }
  };

  const handleSharesChange = (val) => {
    setManualShares(true);
    setShares(val);
    const sh = parseFloat(val);
    if (Number.isFinite(sh) && validDiff) {
      setRisk(Math.floor(sh * (triggerNum - stopNum)));
    }
  };

  const handleMaxShares = () => {
    if (!Number.isFinite(triggerNum) || triggerNum <= 0) return;
    const maxSh = Math.floor(equityNum / triggerNum);
    setManualShares(true);
    setShares(String(maxSh));
    if (validDiff) {
      setRisk(Math.floor(maxSh * (triggerNum - stopNum)));
    }
  };

  const handleResetRisk = () => {
    setManualShares(false);
    setRisk(DEFAULT_RISK);
  };

  const handleClear = () => {
    setManualShares(false);
    setTrigger("");
    setStopVal("");
    setStopPercent("");
    setShares("");
  };

  const applyPreset = (supportPrice, stopPrice) => {
    setManualShares(false);
    if (supportPrice !== undefined && supportPrice !== "") {
      setTrigger(sanitizeDecimal(supportPrice));
    }
    if (stopPrice !== undefined && stopPrice !== "") {
      const s = sanitizeDecimal(stopPrice);
      setStopVal(s);
      const tNum = parseFloat(supportPrice);
      const sNum = parseFloat(s);
      if (Number.isFinite(tNum) && tNum > 0 && Number.isFinite(sNum)) {
        setStopPercent(formatNumber(((tNum - sNum) / tNum) * 100));
      }
    }
  };

  const pTrigger = parseFloat(profitTrigger);
  const pTarget = parseFloat(targetProfit);
  const pShares = parseFloat(profitShares);
  const profit =
    Number.isFinite(pTrigger) &&
    Number.isFinite(pTarget) &&
    Number.isFinite(pShares)
      ? Math.floor(pShares * (pTarget - pTrigger))
      : "";

  return {
    equity,
    setEquity,
    activeEquity,
    setActiveEquity,
    trigger,
    stopVal,
    stopPercent,
    risk,
    shares,
    position,
    tradeNotValid,
    targets,
    profitTrigger,
    setProfitTrigger: (val) => setProfitTrigger(sanitizeDecimal(val)),
    targetProfit,
    setTargetProfit: (val) => setTargetProfit(sanitizeDecimal(val)),
    profitShares,
    setProfitShares: (val) => setProfitShares(sanitizeDecimal(val)),
    profit,
    handleTriggerChange,
    handleStopValChange,
    handleStopPercentChange,
    handleSharesChange,
    handleMaxShares,
    handleResetRisk,
    handleClear,
    applyPreset,
  };
}
