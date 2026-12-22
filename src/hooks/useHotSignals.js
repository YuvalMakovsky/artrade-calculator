import { useMemo } from "react";

const INDEX_SYMBOLS = new Set(["spy", "qqq", "dia", "vt"]);

export function useHotSignals(etfDB, hotItems, rules) {
  return useMemo(() => {
    const etfNamesSet = new Set(etfDB.map((e) => e.etf));

    // Categorize all tracked items for display
    const hotIndexes = hotItems.filter((item) =>
      INDEX_SYMBOLS.has(item.symbol)
    );
    const hotSectors = hotItems.filter(
      (item) => !INDEX_SYMBOLS.has(item.symbol) && etfNamesSet.has(item.symbol)
    );
    const hotStocks = hotItems.filter((item) => !etfNamesSet.has(item.symbol));

    // Only "at_support" items trigger entry signals
    const activeSymbols = new Set(
      hotItems
        .filter((item) => item.status === "at_support")
        .map((item) => item.symbol)
    );

    const activeIndexes = hotIndexes
      .filter((item) => item.status === "at_support")
      .map((item) => item.symbol);

    const signals = [];

    // Rule: Market trend (Indexes)
    if (
      rules.indexesRule.enabled &&
      activeIndexes.length >= Number(rules.indexesRule.minIndexes)
    ) {
      signals.push({
        id: "market-indexes",
        title: "Market Trend (Indexes)",
        reason: `${activeIndexes.length} indexes at support: ${activeIndexes
          .map((i) => i.toUpperCase())
          .join(", ")}`,
        badge: "STRONG MARKET",
        items: activeIndexes,
      });
    }

    // Check every sector ETF against sector rules
    etfDB
      .filter((entry) => !INDEX_SYMBOLS.has(entry.etf))
      .forEach((entry) => {
        const sectorActive = activeSymbols.has(entry.etf);
        const matchingActiveStocks = entry.stocks.filter((s) =>
          activeSymbols.has(s)
        );

        const matchStocksOnly =
          rules.sectorStocksRule.enabled &&
          matchingActiveStocks.length >=
            Number(rules.sectorStocksRule.minStocks);

        const matchSectorPlusStocks =
          rules.sectorPlusStocksRule.enabled &&
          sectorActive &&
          matchingActiveStocks.length >=
            Number(rules.sectorPlusStocksRule.minStocks);

        const matchTriple =
          rules.tripleConfluenceRule.enabled &&
          activeIndexes.length >=
            Number(rules.tripleConfluenceRule.minIndexes) &&
          sectorActive &&
          matchingActiveStocks.length >=
            Number(rules.tripleConfluenceRule.minStocks);

        if (matchStocksOnly || matchSectorPlusStocks || matchTriple) {
          const reasons = [];
          if (matchStocksOnly) {
            reasons.push(`${matchingActiveStocks.length} stocks at support`);
          }
          if (matchSectorPlusStocks) {
            reasons.push(
              `Sector + ${matchingActiveStocks.length} stocks at support`
            );
          }
          if (matchTriple) {
            reasons.push(
              `Index (${activeIndexes[0].toUpperCase()}) + Sector + ${
                matchingActiveStocks.length
              } stock(s)`
            );
          }

          signals.push({
            id: `sector-${entry.etf}`,
            title: entry.etf.toUpperCase(),
            reason: reasons.join(" • "),
            badge: matchTriple ? "TRIPLE CONFLUENCE" : "RECOMMENDED",
            items: [
              ...(sectorActive ? [entry.etf] : []),
              ...matchingActiveStocks,
            ],
          });
        }
      });

    return {
      hotIndexes,
      hotSectors,
      hotStocks,
      signals,
    };
  }, [etfDB, hotItems, rules]);
}
