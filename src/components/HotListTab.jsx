import { useState } from "react";
import RulesSettings from "./RulesSettings";

const STATUS_OPTIONS = [
  { value: "watching", label: "🟡 Watching" },
  { value: "at_support", label: "🔥 At Support" },
  { value: "in_position", label: "🟢 In Position" },
];

function formatDaysAgo(timestamp) {
  if (!timestamp) return "";
  const diffDays = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1d ago";
  return `${diffDays}d ago`;
}

function calcDistancePct(lastPrice, supportPrice) {
  const last = parseFloat(lastPrice);
  const support = parseFloat(supportPrice);
  if (!Number.isFinite(last) || !Number.isFinite(support) || support <= 0) {
    return null;
  }
  return (((last - support) / support) * 100).toFixed(2);
}

function HotItemCard({
  item,
  onUpdate,
  onRemove,
  onExplore,
  onSendToCalc,
  onOpenModal,
}) {
  const distPct = calcDistancePct(item.lastPrice, item.supportPrice);

  return (
    <div className={`hot-item-card status-${item.status}`}>
      <div className="hot-item-top">
        <div className="hot-item-title">
          <button
            className="ticker-link"
            onClick={() => onExplore(item.symbol)}
            onContextMenu={(e) => {
              e.preventDefault();
              onOpenModal({ type: "stock", symbol: item.symbol });
            }}
          >
            {item.symbol.toUpperCase()}
          </button>
          <span className="updated-badge">{formatDaysAgo(item.updatedAt)}</span>
          {distPct !== null && (
            <span
              className={`dist-badge ${
                Math.abs(parseFloat(distPct)) <= 1.5 ? "dist-close" : ""
              }`}
              title="Distance from Support"
            >
              {parseFloat(distPct) > 0 ? `+${distPct}%` : `${distPct}%`}
            </span>
          )}
        </div>

        <div className="hot-item-actions">
          <select
            className="status-select"
            value={item.status}
            onChange={(e) => onUpdate(item.symbol, { status: e.target.value })}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            className="btn-micro"
            title="Send Support & Stop to Calculator"
            onClick={() => onSendToCalc(item.supportPrice, item.stopPrice)}
            disabled={!item.supportPrice}
          >
            ⇄ Calc
          </button>

          <button
            className="btn-micro btn-remove"
            title="Remove"
            onClick={() => onRemove(item.symbol)}
          >
            ×
          </button>
        </div>
      </div>

      <div className="hot-item-prices">
        <input
          type="text"
          placeholder="Support / Trigger"
          value={item.supportPrice}
          onChange={(e) =>
            onUpdate(item.symbol, { supportPrice: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Stop (optional)"
          value={item.stopPrice}
          onChange={(e) => onUpdate(item.symbol, { stopPrice: e.target.value })}
        />
        <input
          type="text"
          placeholder="Last Price"
          value={item.lastPrice}
          onChange={(e) => onUpdate(item.symbol, { lastPrice: e.target.value })}
        />
      </div>

      <input
        type="text"
        className="hot-item-note"
        placeholder="Note (e.g. weekly 20MA, earnings next week...)"
        value={item.note}
        onChange={(e) => onUpdate(item.symbol, { note: e.target.value })}
      />
    </div>
  );
}

export default function HotListTab({
  hotItems,
  analysis,
  rules,
  onUpdateRule,
  onResetRules,
  onToggleHot,
  onUpdateHotItem,
  onClearHot,
  onExplore,
  onSendToCalc,
  onOpenModal,
}) {
  const [quickAdd, setQuickAdd] = useState("");

  const handleQuickAdd = () => {
    const clean = quickAdd.trim().toLowerCase();
    if (!clean) return;
    if (!hotItems.some((i) => i.symbol === clean)) {
      onToggleHot(clean);
    }
    setQuickAdd("");
  };

  const openMultipleInTV = (symbols) => {
    symbols.forEach((sym) => {
      window.open(
        `https://www.tradingview.com/chart/EvRa3Cdl/?symbol=${sym}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  };

  return (
    <div className="hot-list-tab">
      <div className="panel-header mb-12">
        <h3>Swing Watchlist & Signals</h3>
        {hotItems.length > 0 && (
          <button className="btn btn-danger" onClick={onClearHot}>
            Clear All
          </button>
        )}
      </div>

      {/* Quick Add */}
      <div className="input-with-btn mb-12">
        <input
          type="text"
          className="flex-1"
          placeholder="Quick add stock/sector/index (e.g. nvda, xlk, qqq)"
          value={quickAdd}
          onChange={(e) => setQuickAdd(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleQuickAdd()}
        />
        <button className="btn btn-primary" onClick={handleQuickAdd}>
          + Track
        </button>
      </div>

      {/* Dynamic Signal Rules */}
      <RulesSettings
        rules={rules}
        onUpdateRule={onUpdateRule}
        onResetRules={onResetRules}
      />

      {/* Signals Banner */}
      {analysis.signals.length > 0 ? (
        <div className="signals-section mb-12">
          <h4>Recommended Signals ({analysis.signals.length})</h4>
          {analysis.signals.map((sig) => (
            <div key={sig.id} className="signal-card">
              <div className="signal-header">
                <strong>{sig.title}</strong>
                <div className="tabs">
                  <button
                    className="btn-micro"
                    onClick={() => openMultipleInTV(sig.items)}
                    title="Open all charts in TradingView"
                  >
                    ↗ Open TV
                  </button>
                  <span className="signal-badge">{sig.badge}</span>
                </div>
              </div>
              <p className="signal-reason">{sig.reason}</p>
              <div className="chip-list">
                {sig.items.map((item) => (
                  <button
                    key={item}
                    className="chip"
                    onClick={() => onExplore(item)}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="signal-empty mb-12">
          No active signals. Only items set to <strong>🔥 At Support</strong>{" "}
          count toward entry signals.
        </div>
      )}

      {/* Categorized Lists */}
      {[
        { title: "Indexes", list: analysis.hotIndexes },
        { title: "Sectors", list: analysis.hotSectors },
        { title: "Stocks", list: analysis.hotStocks },
      ].map(({ title, list }) => (
        <div key={title} className="hot-category">
          <h4>
            {title} ({list.length})
          </h4>
          {list.length === 0 ? (
            <span className="muted">None</span>
          ) : (
            <div className="hot-cards-list">
              {list.map((item) => (
                <HotItemCard
                  key={item.symbol}
                  item={item}
                  onUpdate={onUpdateHotItem}
                  onRemove={onToggleHot}
                  onExplore={onExplore}
                  onSendToCalc={onSendToCalc}
                  onOpenModal={onOpenModal}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
