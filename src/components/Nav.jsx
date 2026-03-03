import { colors, fonts } from "../styles/theme";

const TABS = ["Dashboard", "Analyze", "Meal Log", "Tips"];

export default function Nav({ active, setActive }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: "rgba(10,10,20,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${colors.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: 64,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26 }}>🌿</span>
        <span
          style={{
            fontFamily: fonts.display,
            fontWeight: 700,
            fontSize: 20,
            color: colors.textPrimary,
            letterSpacing: 0.5,
          }}
        >
          FoodPrint<span style={{ color: colors.green }}>AI</span>
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4 }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              padding: "6px 18px",
              borderRadius: 30,
              border: "none",
              cursor: "pointer",
              fontFamily: fonts.body,
              fontSize: 14,
              fontWeight: 500,
              background: active === tab ? colors.green : "transparent",
              color: active === tab ? "#0a0a14" : colors.textMuted,
              transition: "all 0.2s",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Avatar */}
      <div
        style={{
          width: 36, height: 36,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${colors.green}, ${colors.cyan})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          color: "#0a0a14",
          fontSize: 14,
          cursor: "pointer",
        }}
      >
      </div>
    </nav>
  );
}