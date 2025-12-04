import { useEffect, useState } from "react";
import Map from "./components/Map";
import SideNavbar from "./components/SideNavbar";
import HelpButton from "./components/HelpButton";
import { fetchBars } from "./data/fakeApi";

import type { Bar, ActivePanel, Features } from "./types";

export default function App() {
  const [bars, setBars] = useState<Bar[]>([]);
  const [filters, setFilters] = useState<Features>({
    karaoke: false,
    bingo: false,
    danceFloor: false,
    rooftop: false,
    trivia: false,
    petFriendly: false,
    largeGroups: false,
  });

  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [showZones, setShowZones] = useState(true);

  useEffect(() => {
    fetchBars().then(setBars).catch(console.error);
  }, []);

  const filteredBars = bars.filter((bar) =>
    Object.keys(filters).every((key) => {
      if (!filters[key as keyof Features]) return true;
      return !!bar.features?.[key as keyof Features];
    })
  );

  const togglePanel = (panel: ActivePanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  return (
    <div style={{ position: "relative", height: "100vh", width: "100%" }}>
      {/* Filters */}
      <SideNavbar
        filters={filters}
        setFilters={setFilters}
        showZones={showZones}
        setShowZones={setShowZones}
        isOpen={activePanel === "filters"}
        togglePanel={() => togglePanel("filters")}
      />

      {/* Help Button */}
      <HelpButton
        isOpen={activePanel === "help"}
        togglePanel={() => togglePanel("help")}
      />

      {/* @ts-ignore */}
      <Map bars={filteredBars} showZones={showZones} />
    </div>
  );
}
