import { colors, fonts } from "../../styles/theme";
import { useRotatingTip } from "../../hooks/useRotatingTip";
import { WEEKLY_SCORES } from "../../data/mealLog";

export default function Dashboard({ setActive }) {
  const tip = useRotatingTip(4000);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Hero Card */}
      <div
        style={{
          borderRadius: 24,
          padding: "48px 40px",
          background: "linear-gradient(135deg, #0d2b1a 0%, #0a1628 100%)",
          border: "1px solid rgba(74,222,128,0.15)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow orb */}
        <div
          style={{
            position: "absolute", top: -60, right: -60,
            width: 300, height: 300, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <p
          style={{
            fontFamily: fonts.body,
            color: colors.green,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          Your Eco Score Today
        </p>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
          <span
            style={{
              fontFamily: fonts.display,
              fontSize: 88,
              fontWeight: 700,
              color: colors.textPrimary,
              lineHeight: 1,
            }}
          >
            78
          </span>
          <div style={{ paddingBottom: 12 }}>
            <span style={{ fontSize: 32, color: colors.green }}>/ 100</span>
            <p
              style={{
                margin: "4px 0 0",
                color: colors.textMuted,
                fontFamily: fonts.body,
                fontSize: 13,
              }}
            >
              Great progress! 🎉
            </p>
          </div>
        </div>

        <p
          style={{
            fontFamily: fonts.body,
            color: colors.textSecondary,
            fontSize: 15,
            marginTop: 16,
            maxWidth: 480,
            lineHeight: 1.6,
          }}
        >
          You saved{" "}
          <strong style={{ color: colors.green }}>1.2 kg CO₂</strong> compared
          to an average diet today. Keep it up!
        </p>

        <button
          onClick={() => setActive("Analyze")}
          style={{
            marginTop: 24,
            padding: "12px 28px",
            borderRadius: 30,
            border: "none",
            background: colors.green,
            color: "#0a0a14",
            fontFamily: fonts.body,
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.85)}
          onMouseLeave={(e) => (e.target.style.opacity = 1)}
        >
          Analyze My Meal →
        </button>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {[
          { label: "CO₂ Saved This Week", value: "8.4 kg", icon: "🌍", color: colors.green },
          { label: "Water Saved",          value: "4,200 L", icon: "💧", color: colors.blue  },
          { label: "Meals Tracked",        value: "21",      icon: "🍽️", color: colors.yellow },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              borderRadius: 18,
              padding: "24px 20px",
              background: colors.surface,
              border: `1px solid ${colors.border}`,
            }}
          >
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div
              style={{
                fontFamily: fonts.display,
                fontSize: 28,
                fontWeight: 700,
                color: s.color,
                margin: "8px 0 4px",
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: fonts.body,
                fontSize: 13,
                color: colors.textMuted,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Rotating Tip Banner */}
      <div
        style={{
          borderRadius: 16,
          padding: "20px 24px",
          background: "linear-gradient(135deg, rgba(74,222,128,0.08), rgba(34,211,238,0.06))",
          border: `1px solid ${colors.borderGlow}`,
          fontFamily: fonts.body,
          fontSize: 15,
          color: colors.textSecondary,
          lineHeight: 1.6,
          transition: "all 0.5s",
        }}
      >
        <span style={{ color: colors.green, fontWeight: 600 }}>Eco Tip: </span>
        {tip}
      </div>

      {/* Weekly Chart */}
      <div
        style={{
          borderRadius: 18,
          padding: "28px 24px",
          background: colors.surface,
          border: `1px solid ${colors.border}`,
        }}
      >
        <p
          style={{
            fontFamily: fonts.display,
            fontSize: 18,
            color: colors.textPrimary,
            margin: "0 0 20px",
          }}
        >
          Weekly Eco Score
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 80 }}>
          {WEEKLY_SCORES.map((d) => (
            <div
              key={d.date}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: "100%",
                  background: `rgba(74,222,128,${d.score / 100})`,
                  borderRadius: "6px 6px 0 0",
                  height: `${d.score * 0.7}%`,
                  minHeight: 8,
                  transition: "height 1s ease",
                }}
              />
              <span style={{ fontFamily: fonts.body, fontSize: 12, color: colors.textMuted }}>
                {d.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}