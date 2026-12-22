import { useState } from "react";

export default function RulesSettings({ rules, onUpdateRule, onResetRules }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rules-panel mb-12">
      <div className="panel-header" style={{ marginBottom: isOpen ? 10 : 0 }}>
        <button
          className="btn btn-secondary"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          ⚙️ Signal Rules {isOpen ? "▲" : "▼"}
        </button>
        {isOpen && (
          <button className="btn-micro" onClick={onResetRules}>
            Reset Rules
          </button>
        )}
      </div>

      {isOpen && (
        <div className="rules-list">
          {/* Rule 1: Indexes */}
          <div className="rule-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rules.indexesRule.enabled}
                onChange={(e) =>
                  onUpdateRule("indexesRule", { enabled: e.target.checked })
                }
              />
              <span>Market Trend (min Indexes):</span>
            </label>
            <input
              type="number"
              min="1"
              max="4"
              className="rule-num-input"
              value={rules.indexesRule.minIndexes}
              disabled={!rules.indexesRule.enabled}
              onChange={(e) =>
                onUpdateRule("indexesRule", {
                  minIndexes: Math.max(1, Number(e.target.value)),
                })
              }
            />
          </div>

          {/* Rule 2: Stocks in Sector */}
          <div className="rule-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rules.sectorStocksRule.enabled}
                onChange={(e) =>
                  onUpdateRule("sectorStocksRule", {
                    enabled: e.target.checked,
                  })
                }
              />
              <span>Stocks in same sector:</span>
            </label>
            <input
              type="number"
              min="1"
              max="10"
              className="rule-num-input"
              value={rules.sectorStocksRule.minStocks}
              disabled={!rules.sectorStocksRule.enabled}
              onChange={(e) =>
                onUpdateRule("sectorStocksRule", {
                  minStocks: Math.max(1, Number(e.target.value)),
                })
              }
            />
          </div>

          {/* Rule 3: Sector + Stocks */}
          <div className="rule-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rules.sectorPlusStocksRule.enabled}
                onChange={(e) =>
                  onUpdateRule("sectorPlusStocksRule", {
                    enabled: e.target.checked,
                  })
                }
              />
              <span>Sector + min Stocks:</span>
            </label>
            <input
              type="number"
              min="1"
              max="10"
              className="rule-num-input"
              value={rules.sectorPlusStocksRule.minStocks}
              disabled={!rules.sectorPlusStocksRule.enabled}
              onChange={(e) =>
                onUpdateRule("sectorPlusStocksRule", {
                  minStocks: Math.max(1, Number(e.target.value)),
                })
              }
            />
          </div>

          {/* Rule 4: Triple Confluence */}
          <div className="rule-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rules.tripleConfluenceRule.enabled}
                onChange={(e) =>
                  onUpdateRule("tripleConfluenceRule", {
                    enabled: e.target.checked,
                  })
                }
              />
              <span>Triple (Index + Sector + Stocks):</span>
            </label>
            <div className="rule-multi-inputs">
              <input
                type="number"
                min="1"
                max="4"
                title="Min Indexes"
                className="rule-num-input"
                value={rules.tripleConfluenceRule.minIndexes}
                disabled={!rules.tripleConfluenceRule.enabled}
                onChange={(e) =>
                  onUpdateRule("tripleConfluenceRule", {
                    minIndexes: Math.max(1, Number(e.target.value)),
                  })
                }
              />
              <span className="muted">+</span>
              <input
                type="number"
                min="1"
                max="10"
                title="Min Stocks"
                className="rule-num-input"
                value={rules.tripleConfluenceRule.minStocks}
                disabled={!rules.tripleConfluenceRule.enabled}
                onChange={(e) =>
                  onUpdateRule("tripleConfluenceRule", {
                    minStocks: Math.max(1, Number(e.target.value)),
                  })
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
