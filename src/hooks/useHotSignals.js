import { useMemo } from "react";

const INDEX_SYMBOLS = new Set(["spy", "qqq", "dia", "vt"]);

export function useHotSignals(etfDB, hotItems, rules) {
  return useMemo(() => {
    const etfNamesSet = new Set(etfDB.map((e) => e.etf));

    // Categorize all tracked items for display
    const hotIndexes = hotItems.filter((item) =>
      INDEX_SYMBOLS.has(item.symbol),
    );
    const hotSectors = hotItems.filter(
      (item) => !INDEX_SYMBOLS.has(item.symbol) && etfNamesSet.has(item.symbol),
    );
    const hotStocks = hotItems.filter((item) => !etfNamesSet.has(item.symbol));

    // Only "at_support" items trigger entry signals
    const activeItems = hotItems.filter((item) => item.status === "at_support");
    const activeSymbols = new Set(activeItems.map((item) => item.symbol));

    const activeIndexes = hotIndexes
      .filter((item) => item.status === "at_support")
      .map((item) => item.symbol);

    const activeSectors = hotSectors
      .filter((item) => item.status === "at_support")
      .map((item) => item.symbol);

    const activeStocks = hotStocks
      .filter((item) => item.status === "at_support")
      .map((item) => item.symbol);

    // 1. Build Sector Signals
    const sectorSignals = [];
    etfDB
      .filter((entry) => !INDEX_SYMBOLS.has(entry.etf))
      .forEach((entry) => {
        const sectorActive = activeSymbols.has(entry.etf);
        const matchingActiveStocks = entry.stocks.filter((s) =>
          activeSymbols.has(s),
        );

        const matchStocksOnly =
          matchingActiveStocks.length >= Number(rules.minStocksForSector);
        const matchSectorPlusStocks =
          sectorActive &&
          matchingActiveStocks.length >= Number(rules.minStocksWithSector);

        if (matchStocksOnly || matchSectorPlusStocks) {
          const reasons = [];
          if (matchStocksOnly) {
            reasons.push(`${matchingActiveStocks.length} stocks at support`);
          }
          if (matchSectorPlusStocks) {
            reasons.push(
              `Sector + ${matchingActiveStocks.length} stocks at support`,
            );
          }

          sectorSignals.push({
            id: `sector-${entry.etf}`,
            level: "sector",
            target: entry.etf.toUpperCase(),
            title: `Enter Sector: ${entry.etf.toUpperCase()}`,
            reason: reasons.join(" • "),
            badge: "PRIORITY 2 • SECTOR",
            items: [
              ...(sectorActive ? [entry.etf] : []),
              ...matchingActiveStocks,
            ],
            openSymbols: Array.from(
              new Set([entry.etf, ...matchingActiveStocks]),
            ),
          });
        }
      });

    // 2. Build Market / Index Signal (Top Priority)
    const indexesTriggered =
      activeIndexes.length >= Number(rules.minIndexesForMarket);
    const sectorsTriggered =
      activeSectors.length >= Number(rules.minSectorsForMarket);
    const sectorsWithIndexTriggered =
      activeIndexes.length >= 1 &&
      activeSectors.length >= Number(rules.minSectorsWithIndex);

    const marketReasons = [];
    if (indexesTriggered) {
      marketReasons.push(
        `Indexes-only: ${activeIndexes.map((i) => i.toUpperCase()).join(", ")}`,
      );
    }
    if (sectorsTriggered) {
      marketReasons.push(
        `Sectors-only: ${activeSectors.map((s) => s.toUpperCase()).join(", ")}`,
      );
    }
    if (sectorsWithIndexTriggered) {
      marketReasons.push(
        `Sectors+Index: ${activeSectors.length} sectors + ${activeIndexes
          .map((i) => i.toUpperCase())
          .join(", ")}`,
      );
    }

    const marketSignal =
      indexesTriggered || sectorsTriggered || sectorsWithIndexTriggered
        ? {
            id: "market-priority",
            level: "market",
            target:
              activeIndexes.length > 0
                ? activeIndexes.map((i) => i.toUpperCase()).join(" / ")
                : "SPY / QQQ",
            title: "Enter Index",
            reason: marketReasons.join(" • "),
            badge: "PRIORITY 1 • INDEX",
            items: Array.from(new Set([...activeIndexes, ...activeSectors])),
            openSymbols:
              activeIndexes.length > 0 ? activeIndexes : ["spy", "qqq"],
          }
        : null;

    // Combined prioritized list
    const signals = [...(marketSignal ? [marketSignal] : []), ...sectorSignals];

    const primarySignal = signals.length > 0 ? signals[0] : null;
    const secondarySignals = signals.length > 1 ? signals.slice(1) : [];

    return {
      hotIndexes,
      hotSectors,
      hotStocks,
      activeIndexes,
      activeSectors,
      activeStocks,
      marketSignal,
      sectorSignals,
      primarySignal,
      secondarySignals,
      signals,
    };
  }, [etfDB, hotItems, rules]);
}
