import { useState } from "react";
import { DEFAULT_LOG } from "../../data/mealLog";
import { DEMO_FOODS } from "../../data/foods";
import { getImpactColor, calcSaved, calcEcoScore } from "../../utils/impactHelpers";
import { colors, fonts } from "../../styles/theme";

export default function MealLog() {
  const [log, setLog]       = useState(DEFAULT_LOG);
  const [adding, setAdding] = useState(false);

  const total    = log.reduce((s, e) => s + e.co2, 0);
  const saved    = calcSaved(total);
  const ecoScore = calcEcoScore(log);

  function addMeal(food) {
    const entry = {
      id:    Date.now(),
      meal:  food.name,
      emoji: food.emoji,
      co2:   food.co2,
      time:  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type:  "Added",
    };
    setLog((prev) => [...prev, entry]);
    setAdding(false);
  }

  function removeEntry(id) {
    setLog((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2
            style={{
              fontFamily: fonts.display,
              fontSize: 26,
              color: colors.textPrimary,
              margin: 0,
            }}
          >
            Today's Meal Log
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              color: colors.textMuted,
              fontSize: 14,
              margin: "6px 0 0",
            }}
          >
            Total:{" "}
            <strong style={{ color: colors.yellow }}>{total.toFixed(1)} kg CO₂</strong>
            {" · "}
            Saved{" "}
            <strong style={{ color: colors.green }}>{saved} kg</strong> vs. average
            {" · "}
            Eco Score:{" "}
            <strong style={{ color: colors.green }}>{ecoScore}/100</strong>
          </p>
        </div>
        <button
          onClick={() => setAdding((v) => !v)}
          style={{
            padding: "10px 22px",
            borderRadius: 30,
            border: "none",
            background: colors.green,
            color: "#0a0a14",
            fontFamily: fonts.body,
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          {adding ? "✕ Cancel" : "+ Log Meal"}
        </button>
      </div>

      {/* Food Picker */}
      {adding && (
        <div
          style={{
            borderRadius: 18,
            padding: 20,
            background: colors.surface,
            border: `1px solid ${colors.borderGlow}`,
            animation: "slideIn 0.3s ease",
          }}
        >
          <p
            style={{
              fontFamily: fonts.body,
              color: colors.textSecondary,
              fontSize: 14,
              margin: "0 0 14px",
            }}
          >
            Choose a food to add:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {DEMO_FOODS.map((f) => (
              <button
                key={f.name}
                onClick={() => addMeal(f)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 30,
                  border: `1px solid ${colors.border}`,
                  background: "transparent",
                  color: colors.textPrimary,
                  fontFamily: fonts.body,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.green;
                  e.currentTarget.style.color = colors.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.border;
                  e.currentTarget.style.color = colors.textPrimary;
                }}
              >
                {f.emoji} {f.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Log Entries */}
      {log.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "48px 0",
            color: colors.textMuted,
            fontFamily: fonts.body,
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>🍽️</div>
          No meals logged yet. Add your first meal above!
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {log.map((entry) => (
          <div
            key={entry.id}
            style={{
              borderRadius: 16,
              padding: "18px 20px",
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              display: "flex",
              alignItems: "center",
              gap: 16,
              animation: "slideIn 0.3s ease",
            }}
          >
            <div style={{ fontSize: 32 }}>{entry.emoji}</div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  color: colors.textPrimary,
                  fontSize: 16,
                }}
              >
                {entry.meal}
              </div>
              <div
                style={{
                  fontFamily: fonts.body,
                  color: colors.textMuted,
                  fontSize: 13,
                  marginTop: 2,
                }}
              >
                {entry.type} · {entry.time}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: fonts.display,
                  fontSize: 20,
                  fontWeight: 700,
                  color: getImpactColor(entry.co2),
                }}
              >
                {entry.co2} kg
              </div>
              <div
                style={{
                  fontFamily: fonts.body,
                  fontSize: 11,
                  color: colors.textMuted,
                }}
              >
                CO₂
              </div>
            </div>
            <button
              onClick={() => removeEntry(entry.id)}
              title="Remove"
              style={{
                width: 30, height: 30,
                borderRadius: "50%",
                border: "none",
                background: "rgba(248,113,113,0.1)",
                color: colors.red,
                cursor: "pointer",
                fontSize: 16,
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}