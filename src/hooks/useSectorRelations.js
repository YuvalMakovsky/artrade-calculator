import { useMemo } from "react";

function getQualityClass(count) {
  if (count <= 1) return "lowest-quality";
  if (count === 2) return "low-quality";
  if (count === 3) return "normal-quality";
  if (count === 4) return "high-quality";
  return "highest-quality";
}

export function useSectorRelations(etfDB, selectedSymbol, minOverlap = 1) {
  return useMemo(() => {
    if (!selectedSymbol) return null;

    const selectedEtfEntry = etfDB.find((item) => item.etf === selectedSymbol);
    const selectedStocksSet = new Set(
      selectedEtfEntry ? selectedEtfEntry.stocks : []
    );

    const connectedEtfs = etfDB
      .map((entry) => {
        if (entry.etf === selectedSymbol) {
          return {
            name: entry.etf,
            overlap: entry.stocks.length,
            isBelong: true,
          };
        }

        if (selectedEtfEntry) {
          const overlap = entry.stocks.filter((s) =>
            selectedStocksSet.has(s)
          ).length;
          return overlap >= minOverlap
            ? { name: entry.etf, overlap, isBelong: false }
            : null;
        }

        return entry.stocks.includes(selectedSymbol)
          ? { name: entry.etf, overlap: 1, isBelong: true }
          : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.overlap - a.overlap);

    const connectedNamesSet = new Set(connectedEtfs.map((c) => c.name));

    const counts = {};
    etfDB.forEach((entry) => {
      if (!connectedNamesSet.has(entry.etf)) return;
      entry.stocks.forEach((stock) => {
        counts[stock] = (counts[stock] || 0) + 1;
      });
    });

    const stocks = Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
        qualityClass: getQualityClass(count),
        isBelong: name === selectedSymbol || selectedStocksSet.has(name),
      }))
      .sort((a, b) => b.count - a.count);

    return { stocks, connected: connectedEtfs };
  }, [selectedSymbol, etfDB, minOverlap]);
}
