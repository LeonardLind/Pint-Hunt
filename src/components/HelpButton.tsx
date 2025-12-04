import { Info } from "lucide-react";

interface HelpButtonProps {
  isOpen: boolean;
  togglePanel: () => void;
}

export default function HelpButton({ isOpen, togglePanel }: HelpButtonProps) {
  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        zIndex: 1100,
        background: "rgba(17,24,39,0.95)",
        color: "white",
        borderRadius: 12,
        padding: isOpen ? 16 : "8px 12px",
        width: isOpen ? 260 : 28,
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        transition: "width 0.25s, padding 0.25s",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          fontWeight: 600,
        }}
        onClick={togglePanel}
      >
        <Info size={24} />
      </div>

      {isOpen && (
        <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.4 }}>
          <p>
            🍺 <strong>Welcome to Beer Map!</strong>
          </p>
          <p>
            Green: $0 - $8<br />
            Yellow: $8 - $12<br />
            Red: $12+
          </p>
          <p>
            Use filters to find your perfect bar.  
            Zoom in and click a bar for details.
          </p>
          <p>
            🍻 Drink responsibly, mate — don’t end up being *that guy* on the tram home!
          </p>
        </div>
      )}
    </div>
  );
}
