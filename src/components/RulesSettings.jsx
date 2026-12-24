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
            Reset
          </button>
        )}
      </div>

      {isOpen && (
        <div className="rules-list">
          <div className="rule-row">
            <span>Indexes-only</span>
            <input
              type="number"
              min="1"
              max="4"
              className="rule-num-input"
              value={rules.minIndexesForMarket}
              onChange={(e) =>
                onUpdateRule("minIndexesForMarket", e.target.value)
              }
            />
          </div>

          <div className="rule-row">
            <span>Sectors-only</span>
            <input
              type="number"
              min="1"
              max="15"
              className="rule-num-input"
              value={rules.minSectorsForMarket}
              onChange={(e) =>
                onUpdateRule("minSectorsForMarket", e.target.value)
              }
            />
          </div>

          <div className="rule-row">
            <span>Sectors+Index</span>
            <input
              type="number"
              min="1"
              max="15"
              className="rule-num-input"
              value={rules.minSectorsWithIndex}
              onChange={(e) =>
                onUpdateRule("minSectorsWithIndex", e.target.value)
              }
            />
          </div>

          <div className="rule-row">
            <span>Same-sector stocks</span>
            <input
              type="number"
              min="1"
              max="10"
              className="rule-num-input"
              value={rules.minStocksForSector}
              onChange={(e) =>
                onUpdateRule("minStocksForSector", e.target.value)
              }
            />
          </div>

          <div className="rule-row">
            <span>Same-sector stocks + sector</span>
            <input
              type="number"
              min="1"
              max="10"
              className="rule-num-input"
              value={rules.minStocksWithSector}
              onChange={(e) =>
                onUpdateRule("minStocksWithSector", e.target.value)
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
