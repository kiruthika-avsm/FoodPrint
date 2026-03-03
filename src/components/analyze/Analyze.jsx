import { useState } from "react";
import { DEMO_FOODS } from "../../data/foods";
import { CATEGORIES, COLOR_MAP } from "../../data/constants";
import { getImpactColor, getImpactLabel } from "../../utils/impactHelpers";
import { analyzeFood, getFallbackAnalysis } from "../../services/claudeApi";
import ImpactBar from "../ImpactBar";
import { colors, fonts } from "../../styles/theme";

export default function Analyze() {
  const [query, setQuery]       = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const filtered = DEMO_FOODS.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      f.name.toLowerCase().includes(query.toLowerCase())
  );

  async function handleSelect(food) {
    setSelected(food);
    setLoading(true);
    setAiResult(null);
    try {
      const text = await analyzeFood(food);
      setAiResult(text);
    } catch {
      setAiResult(getFallbackAnalysis(food));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "flex", gap: 24 }}>
      {/* ── Left: Search + Grid ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍  Search a food or meal..."
          style={{
            padding: "14px 20px",
            borderRadius: 14,
            border: `1px solid ${colors.border}`,
            background: colors.surface,
            color: colors.textPrimary,
            fontFamily: fonts.body,
            fontSize: 15,
            outline: "none",
            width: "100%",
            boxSizing: "border-box",
          }}
        />

        {/* Category Filters */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              style={{
                padding: "6px 16px",
                borderRadius: 30,
                border: "1px solid",
                borderColor: category === c ? COLOR_MAP[c] : colors.border,
                background: category === c ? `${COLOR_MAP[c]}22` : "transparent",
                color: category === c ? COLOR_MAP[c] : colors.textMuted,
                fontFamily: fonts.body,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {filtered.length === 0 && (
            <p style={{ color: colors.textMuted, fontFamily: fonts.body, gridColumn: "1/-1" }}>
              No foods match your search.
            </p>
          )}
          {filtered.map((food) => (
            <div
              key={food.name}
              onClick={() => handleSelect(food)}
              style={{
                borderRadius: 16,
                padding: "18px 16px",
                cursor: "pointer",
                background:
                  selected?.name === food.name
                    ? "rgba(74,222,128,0.08)"
                    : colors.surface,
                border: `1px solid ${
                  selected?.name === food.name
                    ? "rgba(74,222,128,0.4)"
                    : colors.border
                }`,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (selected?.name !== food.name)
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }}
              onMouseLeave={(e) => {
                if (selected?.name !== food.name)
                  e.currentTarget.style.borderColor = colors.border;
              }}
            >
              <div style={{ fontSize: 30 }}>{food.emoji}</div>
              <div
                style={{
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  color: colors.textPrimary,
                  fontSize: 15,
                  margin: "8px 0 4px",
                }}
              >
                {food.name}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div
                  style={{
                    width: 8, height: 8,
                    borderRadius: "50%",
                    background: getImpactColor(food.co2),
                  }}
                />
                <span
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 13,
                    color: colors.textMuted,
                  }}
                >
                  {food.co2} kg CO₂ · {getImpactLabel(food.co2)}
                </span>
              </div>
              <ImpactBar value={food.co2} max={6} color={getImpactColor(food.co2)} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Right: AI Panel ── */}
      <div style={{ width: 340, flexShrink: 0 }}>
        <div
          style={{
            borderRadius: 20,
            padding: "28px 24px",
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            position: "sticky",
            top: 80,
          }}
        >
          {!selected ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 48 }}>🍽️</div>
              <p
                style={{
                  fontFamily: fonts.body,
                  color: "#475569",
                  fontSize: 15,
                  marginTop: 12,
                  lineHeight: 1.6,
                }}
              >
                Select any food to get an AI-powered environmental analysis.
              </p>
            </div>
          ) : (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div style={{ fontSize: 48 }}>{selected.emoji}</div>
              <h3
                style={{
                  fontFamily: fonts.display,
                  fontSize: 22,
                  color: colors.textPrimary,
                  margin: "12px 0 4px",
                }}
              >
                {selected.name}
              </h3>
              <span
                style={{
                  display: "inline-block",
                  padding: "3px 12px",
                  borderRadius: 20,
                  background: `${COLOR_MAP[selected.category]}22`,
                  color: COLOR_MAP[selected.category],
                  fontSize: 12,
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  marginBottom: 20,
                }}
              >
                {selected.category}
              </span>

              {/* Metrics */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 8,
                  marginBottom: 20,
                }}
              >
                {[
                  { label: "CO₂",   value: `${selected.co2}kg`,    color: getImpactColor(selected.co2) },
                  { label: "Water", value: `${selected.water}L`,   color: colors.blue                  },
                  { label: "Land",  value: `${selected.land}m²`,   color: colors.yellow                },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      borderRadius: 12,
                      padding: "12px 8px",
                      background: colors.surfaceAlt,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: fonts.display,
                        fontSize: 16,
                        fontWeight: 700,
                        color: m.color,
                      }}
                    >
                      {m.value}
                    </div>
                    <div
                      style={{
                        fontFamily: fonts.body,
                        fontSize: 11,
                        color: colors.textMuted,
                        marginTop: 2,
                      }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Output */}
              <div
                style={{
                  borderRadius: 12,
                  padding: 16,
                  background: colors.surfaceAlt,
                  minHeight: 120,
                }}
              >
                {loading ? (
                  <div>
                    {[90, 100, 70, 85].map((w, i) => (
                      <div
                        key={i}
                        style={{
                          height: 11,
                          borderRadius: 6,
                          background:
                            "linear-gradient(90deg,#1e2a3a,#2a3a4a,#1e2a3a)",
                          backgroundSize: "200%",
                          animation: "shimmer 1.5s infinite",
                          width: `${w}%`,
                          marginBottom: 8,
                        }}
                      />
                    ))}
                    <p
                      style={{
                        fontFamily: fonts.body,
                        color: colors.green,
                        fontSize: 13,
                        margin: "8px 0 0",
                      }}
                    >
                      🤖 AI analyzing…
                    </p>
                  </div>
                ) : (
                  <p
                    style={{
                      fontFamily: fonts.body,
                      fontSize: 14,
                      color: colors.textSecondary,
                      lineHeight: 1.75,
                      margin: 0,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {aiResult}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}