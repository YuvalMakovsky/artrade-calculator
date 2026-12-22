export default function Calculator({ calc }) {
  return (
    <div className="panel calculator-panel">
      <div className="panel-header">
        <h2>Position Calculator</h2>
        <button className="btn btn-danger" onClick={calc.handleClear}>
          Clear
        </button>
      </div>

      {/* Equity & Position */}
      <div className="grid-2">
        <div className="field">
          <label className="checkbox-label">
            Equity
            <input
              type="checkbox"
              checked={calc.activeEquity}
              onChange={(e) => calc.setActiveEquity(e.target.checked)}
            />
          </label>
          <div className="input-prefix">
            <span>$</span>
            <input
              type="number"
              disabled={!calc.activeEquity}
              value={calc.equity}
              onChange={(e) => calc.setEquity(e.target.value)}
              placeholder="Enter Equity"
            />
          </div>
        </div>

        <div className="field">
          <label>Position Size</label>
          <div className="input-prefix">
            <span>$</span>
            <input
              type="number"
              disabled
              className={calc.tradeNotValid ? "blinking" : ""}
              value={calc.position}
              placeholder="Position"
            />
          </div>
        </div>
      </div>

      {/* Trigger */}
      <div className="field">
        <label>Trigger</label>
        <input
          type="text"
          value={calc.trigger}
          onChange={(e) => calc.handleTriggerChange(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && calc.handleTriggerChange("")}
          placeholder="Enter Trigger"
          autoFocus
        />
      </div>

      {/* Stop */}
      <div className="grid-2">
        <div className="field">
          <label>Stop (Price)</label>
          <input
            type="text"
            value={calc.stopVal}
            onChange={(e) => calc.handleStopValChange(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Escape" && calc.handleStopValChange("")
            }
            placeholder="By Price"
          />
        </div>
        <div className="field">
          <label>Stop (%)</label>
          <input
            type="text"
            value={calc.stopPercent}
            onChange={(e) => calc.handleStopPercentChange(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Escape" && calc.handleStopPercentChange("")
            }
            placeholder="By Percent"
          />
        </div>
      </div>

      {/* Targets */}
      <div className="field">
        <label>Targets (1R – 4R)</label>
        <div className="grid-4">
          <input
            type="text"
            disabled
            value={calc.targets.first}
            placeholder="1R"
          />
          <input
            type="text"
            disabled
            value={calc.targets.second}
            placeholder="2R"
          />
          <input
            type="text"
            disabled
            value={calc.targets.third}
            placeholder="3R"
          />
          <input
            type="text"
            disabled
            value={calc.targets.fourth}
            placeholder="4R"
          />
        </div>
      </div>

      {/* Risk */}
      <div className="field">
        <label>Risk</label>
        <div className="input-with-btn">
          <div className="input-prefix flex-1">
            <span>$</span>
            <input
              type="number"
              disabled
              value={calc.risk}
              placeholder="Risk"
            />
          </div>
          <button className="btn btn-primary" onClick={calc.handleResetRisk}>
            Reset
          </button>
        </div>
      </div>

      {/* Shares */}
      <div className="field">
        <label>Shares</label>
        <div className="input-with-btn">
          <input
            type="text"
            className="flex-1"
            value={calc.shares}
            onChange={(e) => calc.handleSharesChange(e.target.value)}
            placeholder="Enter Shares"
          />
          <button className="btn btn-primary" onClick={calc.handleMaxShares}>
            Max
          </button>
        </div>
      </div>

      <hr className="divider" />

      {/* Profit Calculator */}
      <h3>Quick Profit</h3>
      <div className="grid-4">
        <div className="field">
          <div className="label-row">
            <label>Trigger</label>
            <button className="btn-micro" onClick={calc.copyTriggerToProfit}>
              Copy
            </button>
          </div>
          <input
            type="text"
            value={calc.profitTrigger}
            onChange={(e) => calc.setProfitTrigger(e.target.value)}
            placeholder="Trigger"
          />
        </div>

        <div className="field">
          <label>Current Price</label>
          <input
            type="text"
            value={calc.targetProfit}
            onChange={(e) => calc.setTargetProfit(e.target.value)}
            placeholder="Price"
          />
        </div>

        <div className="field">
          <div className="label-row">
            <label>Shares</label>
            <button className="btn-micro" onClick={calc.copySharesToProfit}>
              Copy
            </button>
          </div>
          <input
            type="text"
            value={calc.profitShares}
            onChange={(e) => calc.setProfitShares(e.target.value)}
            placeholder="Shares"
          />
        </div>

        <div className="field">
          <label>Profit</label>
          <div className="input-prefix">
            <span>$</span>
            <input type="number" disabled value={calc.profit} placeholder="0" />
          </div>
        </div>
      </div>
    </div>
  );
}
