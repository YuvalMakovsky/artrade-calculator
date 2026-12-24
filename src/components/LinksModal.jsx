export default function LinksModal({ modal, onClose }) {
  if (!modal) return null;

  const { type, symbol } = modal;
  const upperSymbol = symbol ? symbol.toUpperCase() : "";
  const open = (url) => window.open(url, "_blank", "noopener,noreferrer");

  let links = [];
  if (type === "stock") {
    links = [
      {
        label: "TradingView",
        url: `https://www.tradingview.com/chart/?symbol=${upperSymbol}`,
      },
      {
        label: "GuruFocus",
        url: `https://www.gurufocus.com/stock/${symbol}/summary`,
      },
      {
        label: "Finviz",
        url: `https://finviz.com/quote.ashx?t=${upperSymbol}`,
      },
      { label: "Exposure", url: `https://etfdb.com/stock/${symbol}` },
      {
        label: "Stock Analysis",
        url: `https://stockanalysis.com/stocks/${symbol}/financials/`,
      },
      {
        label: "Nasdaq",
        url: `https://www.nasdaq.com/market-activity/stocks/${symbol}`,
      },
    ];
  } else if (type === "etf") {
    links = [
      {
        label: "TradingView",
        url: `https://www.tradingview.com/chart/?symbol=${upperSymbol}`,
      },
      {
        label: "Finviz",
        url: `https://finviz.com/quote.ashx?t=${upperSymbol}`,
      },
      { label: "ETFDB", url: `https://etfdb.com/etf/${symbol}/#holdings` },
    ];
  } else if (type === "maps") {
    links = [
      { label: "Stocks Map", url: "https://finviz.com/map.ashx?t=sec" },
      { label: "ETF Map", url: "https://finviz.com/map.ashx?t=etf" },
    ];
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="links-modal" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h3>{upperSymbol ? `${upperSymbol} Links` : "Finviz Maps"}</h3>
          <button className="btn-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-grid">
          {links.map((link) => (
            <button
              key={link.label}
              className="square generic-square"
              onClick={() => open(link.url)}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
