import { useState } from "react";
import useCrytoSocket from "./hooks/useCryptoSocket";

import Header from "./components/Header";
import Footer from "./components/Footer";
import PriceList from "./components/PriceList";
import SearchBar from "./components/SearchBar";
import WatchItem from "./components/WatchItem";
import StatsPanel from "./components/StatsPanel";
import MarketStatus from "./components/MarketStatus";
import ThemeToggle from "./components/ThemeToggle";
import Watchlist from "./components/Watchlist";


export default function App() {
  const prices = useCrytoSocket();
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  const filtered = Object.fromEntries(
    Object.entries(prices).filter(([s]) =>
      s.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className={dark ? "dark" : ""}>
      <Header />
      <ThemeToggle toggle={() => setDark(!dark)} />
      <MarketStatus />
      <SearchBar setSearch={setSearch} />
      <StatsPanel count={Object.keys(filtered).length} />
      <PriceList prices={filtered} />
      <Watchlist list={["BTCUSDT", "ETHUSDT"]} />
      {/* ===================================================== */}
      <TradePanel />
      <ConnectionStatus status={true} />
    </div>
  )

}