import { colors, fonts } from "../../styles/theme";

const TIPS_CARDS = [
  {
    icon: "🌱", title: "Go Plant-Based",
    desc: "Even one plant-based day per week can save up to 340 kg of CO₂ annually. Legumes, grains, and vegetables have a fraction of the footprint of animal products.",
    tag: "High Impact",
  },
  {
    icon: "🛒", title: "Shop Local & Seasonal",
    desc: "Buying produce in season from local farms slashes transport emissions by up to 50% and supports local ecosystems.",
    tag: "Easy Win",
  },
  {
    icon: "♻️", title: "Reduce Food Waste",
    desc: "About 1/3 of all food globally is wasted. Plan meals, store food properly, and compost scraps to cut your personal contribution.",
    tag: "High Impact",
  },
  {
    icon: "💧", title: "Choose Low-Water Foods",
    desc: "Almonds, beef, and rice are water-intensive. Lentils, oats, and seasonal vegetables use significantly less water per calorie.",
    tag: "Moderate",
  },
  {
    icon: "🐟", title: "Opt for Sustainable Seafood",
    desc: "Check for MSC certification or use apps like Seafood Watch to choose fish that are caught or farmed responsibly.",
    tag: "Easy Win",
  },
  {
    icon: "🍳", title: "Cook Smarter",
    desc: "Batch cooking, using lids on pots, and choosing induction over gas all reduce energy used in food preparation.",
    tag: "Moderate",
  },
  {
    icon: "🌍", title: "Know Your Footprint",
    desc: "Use tools like FoodPrint AI to track the environmental impact of every meal and identify your biggest opportunities.",
    tag: "Easy Win",
  },
  {
    icon: "🥛", title: "Rethink Dairy",
    desc: "Dairy milk has 3–4x more emissions than plant alternatives. Try oat, soy, or almond milk in your coffee and cooking.",
    tag: "High Impact",
  },
];

const TAG_COLORS = {
  "High Impact": colors.green ?? "#4ade80",
  "Easy Win":    "#60a5fa",
  "Moderate":    "#fbbf24",
};

export default function Tips() {
  return (
    <div>
      <h2
        style={{
          fontFamily: fonts.display,
          fontSize: 28,
          color: "#e8f5e9",
          margin: "0 0 8px",
        }}
      >
        Eco Eating Tips
      </h2>
      <p
        style={{
          fontFamily: fonts.body,
          color: "#64748b",
          margin: "0 0 28px",
          fontSize: 15,
        }}
      >
        Science-backed ways to reduce your food's environmental footprint.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {TIPS_CARDS.map((c) => (
          <div
            key={c.title}
            style={{
              borderRadius: 20,
              padding: "28px 24px",
              background: "#0f0f1e",
              border: "1px solid rgba(255,255,255,0.06)",
              transition: "border-color 0.2s, transform 0.2s",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(74,222,128,0.25)";
              e.currentTarget.style.transform   = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
              e.currentTarget.style.transform   = "translateY(0)";
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 14,
              }}
            >
              <span style={{ fontSize: 32 }}>{c.icon}</span>
              <span
                style={{
                  padding: "3px 12px",
                  borderRadius: 20,
                  fontSize: 11,
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  background: `${TAG_COLORS[c.tag]}22`,
                  color: TAG_COLORS[c.tag],
                }}
              >
                {c.tag}
              </span>
            </div>
            <h3
              style={{
                fontFamily: fonts.display,
                fontSize: 20,
                color: "#e8f5e9",
                margin: "0 0 10px",
              }}
            >
              {c.title}
            </h3>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 14,
                color: "#94a3b8",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              {c.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}