import RulesSettings from "./RulesSettings";

export default function SignalsTab({
  analysis,
  rules,
  onUpdateRule,
  onResetRules,
  onExplore,
}) {
  const openInTV = (sym) => {
    if (!sym) return;
    window.open(
      `https://www.tradingview.com/chart/?symbol=${sym.toUpperCase()}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const hasActive =
    analysis.activeIndexes.length > 0 ||
    analysis.activeSectors.length > 0 ||
    analysis.activeStocks.length > 0;

  return (
    <div className="signals-tab">
      <div className="panel-header mb-12">
        <h3>Entry Priority & Signals</h3>
      </div>

      <RulesSettings
        rules={rules}
        onUpdateRule={onUpdateRule}
        onResetRules={onResetRules}
      />

      {/* Primary Recommendation */}
      {analysis.primarySignal ? (
        <div className="signals-section mb-12">
          <h4>Top Priority Entry</h4>
          <div className="signal-card">
            <div className="signal-header">
              <strong>{analysis.primarySignal.title}</strong>
              <div className="tabs">
                <button
                  className="btn-micro"
                  onClick={() =>
                    openInTV(analysis.primarySignal.openSymbols[0])
                  }
                >
                  ↗ Open TV
                </button>
                <span className="signal-badge">
                  {analysis.primarySignal.badge}
                </span>
              </div>
            </div>
            <p className="signal-reason">{analysis.primarySignal.reason}</p>
            <div className="chip-list">
              {analysis.primarySignal.items.map((item) => (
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

          {/* Secondary / Supporting Signals */}
          {analysis.secondarySignals.length > 0 && (
            <div className="mt-8">
              <div className="muted mb-12" style={{ fontWeight: 600 }}>
                Supporting / Lower Priority ({analysis.secondarySignals.length})
              </div>
              {analysis.secondarySignals.map((sig) => (
                <div
                  key={sig.id}
                  className="signal-card"
                  style={{ opacity: 0.85 }}
                >
                  <div className="signal-header">
                    <strong>{sig.title}</strong>
                    <div className="tabs">
                      <button
                        className="btn-micro"
                        onClick={() => openInTV(sig.openSymbols[0])}
                      >
                        ↗ Open TV
                      </button>
                      <span
                        className="signal-badge"
                        style={{ background: "#6b7280" }}
                      >
                        {sig.badge}
                      </span>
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
          )}
        </div>
      ) : (
        <div className="signal-empty mb-12">
          No entry priority triggered yet. Set items to{" "}
          <strong>🔥 At Support</strong> in the Hot tab.
        </div>
      )}

      {/* Summary of everything currently At Support */}
      <div className="hot-category">
        <h4>Currently At Support</h4>
        {!hasActive ? (
          <span className="muted">Nothing at support right now.</span>
        ) : (
          <div className="chip-list">
            {analysis.activeIndexes.map((sym) => (
              <button
                key={`idx-${sym}`}
                className="tag tag-index"
                onClick={() => onExplore(sym)}
                style={{ border: "none", cursor: "pointer" }}
              >
                {sym.toUpperCase()}
              </button>
            ))}
            {analysis.activeSectors.map((sym) => (
              <button
                key={`sec-${sym}`}
                className="tag tag-sector"
                onClick={() => onExplore(sym)}
                style={{ border: "none", cursor: "pointer" }}
              >
                {sym.toUpperCase()}
              </button>
            ))}
            {analysis.activeStocks.map((sym) => (
              <button
                key={`stk-${sym}`}
                className="tag tag-hot"
                onClick={() => onExplore(sym)}
                style={{ border: "none", cursor: "pointer" }}
              >
                {sym.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
