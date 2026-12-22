export default function SectorExplorer({
  etfDB,
  query,
  setQuery,
  selectedSymbol,
  results,
  onSearch,
  onClear,
  onOpenModal,
  isHot,
  onToggleHot,
}) {
  return (
    <>
      <div className="input-with-btn mb-12">
        <input
          type="text"
          className="flex-1"
          placeholder="Search stock or ETF (e.g. xlk, aapl, spy)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
        />
        <button className="btn btn-primary" onClick={() => onSearch()}>
          Search
        </button>
      </div>

      {!results ? (
        <div>
          <p className="muted mb-12">
            Quick select a sector / ETF (click 🔥 to mark hot):
          </p>
          <div className="chip-list">
            {etfDB.map((item) => (
              <div key={item.etf} className="chip-with-hot">
                <button className="chip" onClick={() => onSearch(item.etf)}>
                  {item.etf.toUpperCase()}
                </button>
                <button
                  className={`hot-mini-btn ${isHot(item.etf) ? "is-hot" : ""}`}
                  onClick={() => onToggleHot(item.etf)}
                  title="Toggle Hot"
                >
                  🔥
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="panel-header mb-12">
            <span>
              Showing connections for:{" "}
              <strong>{selectedSymbol.toUpperCase()}</strong>
            </span>
            <div className="tabs">
              <button
                className={`btn ${
                  isHot(selectedSymbol) ? "btn-hot" : "btn-secondary"
                }`}
                onClick={() => onToggleHot(selectedSymbol)}
              >
                {isHot(selectedSymbol) ? "🔥 Hot" : "Mark Hot"}
              </button>
              <button className="btn btn-secondary" onClick={onClear}>
                Clear
              </button>
            </div>
          </div>

          <h3>Connected Stocks</h3>
          <div className="squares-grid mb-12">
            {results.stocks.map((stock) => (
              <div
                key={stock.name}
                className={`square ${stock.qualityClass} ${
                  stock.isBelong ? "isbelong" : ""
                }`}
                onClick={() => onSearch(stock.name)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onOpenModal({ type: "stock", symbol: stock.name });
                }}
                title="Click to explore • Right-click for links"
              >
                <button
                  className={`card-hot-btn ${
                    isHot(stock.name) ? "is-hot" : ""
                  }`}
                  title="Toggle Hot"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleHot(stock.name);
                  }}
                >
                  🔥
                </button>
                <span>{stock.name.toUpperCase()}</span>
                <button
                  className="card-link-btn"
                  title="Open external links"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal({ type: "stock", symbol: stock.name });
                  }}
                >
                  ↗
                </button>
              </div>
            ))}
            {results.stocks.length === 0 && (
              <p className="muted">No stocks found.</p>
            )}
          </div>

          <h3>Connected Indexes</h3>
          <div className="squares-grid">
            {results.connected.map((conn) => (
              <div
                key={conn.name}
                className={`square generic-square ${
                  conn.isBelong ? "isbelong" : ""
                }`}
                onClick={() => onSearch(conn.name)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onOpenModal({ type: "etf", symbol: conn.name });
                }}
                title="Click to explore • Right-click for links"
              >
                <button
                  className={`card-hot-btn ${isHot(conn.name) ? "is-hot" : ""}`}
                  title="Toggle Hot"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleHot(conn.name);
                  }}
                >
                  🔥
                </button>
                <span>{conn.name.toUpperCase()}</span>
                <button
                  className="card-link-btn"
                  title="Open external links"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal({ type: "etf", symbol: conn.name });
                  }}
                >
                  ↗
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
