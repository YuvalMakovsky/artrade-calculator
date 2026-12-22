import { useState, useRef } from "react";

export default function SectorManager({ etfDB, onSave, onReset }) {
  const [selectedEtf, setSelectedEtf] = useState(etfDB[0]?.etf || "");
  const [newEtfName, setNewEtfName] = useState("");
  const [newStock, setNewStock] = useState("");
  const fileInputRef = useRef(null);

  const currentItem = etfDB.find((item) => item.etf === selectedEtf);

  const handleAddEtf = () => {
    const clean = newEtfName.trim().toLowerCase();
    if (!clean) return;
    if (etfDB.some((item) => item.etf === clean)) {
      alert(`"${clean.toUpperCase()}" already exists.`);
      return;
    }
    const updated = [...etfDB, { etf: clean, stocks: [] }];
    onSave(updated);
    setSelectedEtf(clean);
    setNewEtfName("");
  };

  const handleDeleteEtf = (etfName) => {
    if (!window.confirm(`Delete ${etfName.toUpperCase()}?`)) return;
    const updated = etfDB.filter((item) => item.etf !== etfName);
    onSave(updated);
    setSelectedEtf(updated[0]?.etf || "");
  };

  const handleAddStock = () => {
    if (!currentItem) return;
    const tickers = newStock
      .split(/[\s,]+/)
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    if (!tickers.length) return;

    const merged = Array.from(new Set([...currentItem.stocks, ...tickers]));
    const updated = etfDB.map((item) =>
      item.etf === currentItem.etf ? { ...item, stocks: merged } : item
    );
    onSave(updated);
    setNewStock("");
  };

  const handleRemoveStock = (ticker) => {
    const updated = etfDB.map((item) =>
      item.etf === currentItem.etf
        ? { ...item, stocks: item.stocks.filter((s) => s !== ticker) }
        : item
    );
    onSave(updated);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(etfDB, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "artrade-etfDB.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        const cleaned = parsed.map((item) => ({
          etf: String(item.etf).trim().toLowerCase(),
          stocks: Array.isArray(item.stocks)
            ? item.stocks.map((s) => String(s).trim().toLowerCase())
            : [],
        }));
        onSave(cleaned);
        setSelectedEtf(cleaned[0]?.etf || "");
      } catch {
        alert("Invalid JSON file. Expected an array of ETF objects.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="manager">
      <div className="manager-toolbar">
        <button className="btn btn-secondary" onClick={handleExport}>
          Export JSON
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          Import JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: "none" }}
          onChange={handleImport}
        />
        <button className="btn btn-danger" onClick={onReset}>
          Reset Defaults
        </button>
      </div>

      {/* Add new ETF */}
      <div className="input-with-btn mb-12">
        <input
          type="text"
          className="flex-1"
          placeholder="New sector / ETF (e.g. smh)"
          value={newEtfName}
          onChange={(e) => setNewEtfName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddEtf()}
        />
        <button className="btn btn-primary" onClick={handleAddEtf}>
          + Add ETF
        </button>
      </div>

      {/* ETF Selector Tabs */}
      <div className="chip-list mb-12">
        {etfDB.map((item) => (
          <button
            key={item.etf}
            className={`chip ${item.etf === selectedEtf ? "chip-active" : ""}`}
            onClick={() => setSelectedEtf(item.etf)}
          >
            {item.etf.toUpperCase()}
          </button>
        ))}
      </div>

      {currentItem && (
        <div className="manager-editor">
          <div className="panel-header">
            <h3>Editing: {currentItem.etf.toUpperCase()}</h3>
            <button
              className="btn btn-danger"
              onClick={() => handleDeleteEtf(currentItem.etf)}
            >
              Delete ETF
            </button>
          </div>

          <div className="field">
            <label>Stocks (comma or space separated)</label>
            <div className="input-with-btn">
              <input
                type="text"
                className="flex-1"
                placeholder="e.g. aapl, msft, nvda"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddStock()}
              />
              <button className="btn btn-primary" onClick={handleAddStock}>
                Add
              </button>
            </div>
            <div className="chip-list mt-8">
              {currentItem.stocks.map((s) => (
                <span key={s} className="tag">
                  {s.toUpperCase()}
                  <button onClick={() => handleRemoveStock(s)}>×</button>
                </span>
              ))}
              {currentItem.stocks.length === 0 && (
                <span className="muted">No stocks mapped yet</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
