import React from "react";
import { Features } from "../types";

interface SideNavbarProps {
  filters: Features;
  setFilters: React.Dispatch<React.SetStateAction<Features>>;
  showZones: boolean;
  setShowZones: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  togglePanel: () => void;
}

export default function SideNavbar({
  filters,
  setFilters,
  showZones,
  setShowZones,
  isOpen,
  togglePanel,
}: SideNavbarProps) {
  const icons: Record<keyof Features, string> = {
    karaoke: "🎤",
    bingo: "🎲",
    danceFloor: "💃",
    rooftop: "🌇",
    trivia: "❓",
    petFriendly: "🐶",
    largeGroups: "👥",
  };

  const handleToggle = (key: keyof Features) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: isOpen ? 100 : 80,
        zIndex: 1100,
        background: "rgba(17,24,39,0.95)",
        color: "white",
        borderRadius: 12,
        padding: isOpen ? 12 : "8px 8px",
        width: isOpen ? 220 : 70,
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        transition: "width 0.25s, right 0.25s, padding 0.25s",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
          fontWeight: 600,
        }}
        onClick={togglePanel}
      >
        <span>Filters</span>
        <span
          style={{
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.25s",
          }}
        >
          ▶
        </span>
      </div>

      {/* Filter content */}
      {isOpen && (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            {(Object.keys(icons) as (keyof Features)[]).map((key) => (
              <label
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 8px",
                  borderRadius: 8,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={filters[key]}
                  onChange={() => handleToggle(key)}
                  style={{ width: 16, height: 16 }}
                />
                <span style={{ width: 22, textAlign: "center" }}>{icons[key]}</span>
                <span style={{ color: "#e5e7eb", fontSize: 14, flex: 1 }}>
                  {key === "danceFloor"
                    ? "Dance Floor"
                    : key === "petFriendly"
                    ? "Pet Friendly"
                    : key === "largeGroups"
                    ? "Large Groups"
                    : key === "trivia"
                    ? "Trivia / Quiz"
                    : key.charAt(0).toUpperCase() + key.slice(1)}
                </span>
              </label>
            ))}
          </div>

          <button
            onClick={() => setShowZones(!showZones)}
            style={{
              marginTop: 10,
              width: "100%",
              padding: "9px 10px",
              borderRadius: 8,
              border: "none",
              background: showZones ? "#2563eb" : "rgba(255,255,255,0.06)",
              color: showZones ? "white" : "#e5e7eb",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {showZones ? "Hide zones" : "Show zones"}
          </button>
        </>
      )}
    </div>
  );
}
