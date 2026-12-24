import { useRef, useState } from "react";
import { useEtfDB } from "./hooks/useEtfDB";
import { useSectorRelations } from "./hooks/useSectorRelations";
import { useHotList } from "./hooks/useHotList";
import { useSignalRules } from "./hooks/useSignalRules";
import { useHotSignals } from "./hooks/useHotSignals";
import { useCalculator } from "./hooks/useCalculator";
import Calculator from "./components/Calculator";
import SectorExplorer from "./components/SectorExplorer";
import HotListTab from "./components/HotListTab";
import SectorManager from "./components/SectorManager";
import LinksModal from "./components/LinksModal";
import "./App.css";

export default function App() {
  const { etfDB, setEtfDB, resetDB } = useEtfDB();
  const { hotItems, toggleHot, updateHotItem, isHot, clearHotList } =
    useHotList();
  const { rules, updateRule, resetRules } = useSignalRules();
  const hotAnalysis = useHotSignals(etfDB, hotItems, rules);
  const calc = useCalculator();

  const [activeTab, setActiveTab] = useState("explorer");
  const [query, setQuery] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [modal, setModal] = useState(null);

  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0); // 0 = Calculator, 1 = Explorer/Hot

  const results = useSectorRelations(etfDB, selectedSymbol);

  const scrollToSlide = (index) => {
    const el = carouselRef.current;
    if (!el) return;
    const targetLeft = index === 0 ? 0 : el.scrollWidth;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveSlide(index);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const isSecond = el.scrollLeft > el.clientWidth / 2;
    setActiveSlide(isSecond ? 1 : 0);
  };

  const handleSearch = (symbol) => {
    const clean = (symbol ?? query).trim().toLowerCase();
    if (!clean) return;
    setSelectedSymbol(clean);
    setQuery("");
    setActiveTab("explorer");
  };

  const handleResetDB = () => {
    resetDB();
    setSelectedSymbol("");
  };

  const handleSendToCalc = (supportPrice, stopPrice) => {
    calc.applyPreset(supportPrice, stopPrice);
    scrollToSlide(0);
  };

  return (
    <>
      <div className="mobile-carousel-nav">
        <button
          className={`btn ${activeSlide === 0 ? "btn-primary" : "btn-secondary"}`}
          onClick={() => scrollToSlide(0)}
        >
          Calculator
        </button>
        <button
          className={`btn ${activeSlide === 1 ? "btn-primary" : "btn-secondary"}`}
          onClick={() => scrollToSlide(1)}
        >
          Explorer / Hot
        </button>
      </div>

      <div
        className="app-layout"
        ref={carouselRef}
        onScroll={handleCarouselScroll}
      >
        <Calculator calc={calc} />

        <div className="panel explorer-panel">
          <div className="panel-header">
            <div className="tabs">
              <button
                className={`btn ${
                  activeTab === "explorer" ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => setActiveTab("explorer")}
              >
                Explorer
              </button>
              <button
                className={`btn ${
                  activeTab === "hot" ? "btn-hot" : "btn-secondary"
                }`}
                onClick={() => setActiveTab("hot")}
              >
                🔥 Hot ({hotItems.length})
                {hotAnalysis.signals.length > 0 && (
                  <span className="tab-signal-dot" />
                )}
              </button>
              <button
                className={`btn ${
                  activeTab === "manage" ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => setActiveTab("manage")}
              >
                Manage DB
              </button>
            </div>
            <button
              className="btn btn-success"
              onClick={() => setModal({ type: "maps" })}
            >
              Maps
            </button>
          </div>

          {activeTab === "manage" ? (
            <SectorManager
              etfDB={etfDB}
              onSave={setEtfDB}
              onReset={handleResetDB}
            />
          ) : activeTab === "hot" ? (
            <HotListTab
              hotItems={hotItems}
              analysis={hotAnalysis}
              rules={rules}
              onUpdateRule={updateRule}
              onResetRules={resetRules}
              onToggleHot={toggleHot}
              onUpdateHotItem={updateHotItem}
              onClearHot={clearHotList}
              onExplore={handleSearch}
              onSendToCalc={handleSendToCalc}
              onOpenModal={setModal}
            />
          ) : (
            <SectorExplorer
              etfDB={etfDB}
              query={query}
              setQuery={setQuery}
              selectedSymbol={selectedSymbol}
              results={results}
              onSearch={handleSearch}
              onClear={() => setSelectedSymbol("")}
              onOpenModal={setModal}
              isHot={isHot}
              onToggleHot={toggleHot}
            />
          )}
        </div>
      </div>

      <LinksModal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}
