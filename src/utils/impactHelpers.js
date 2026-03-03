export function getImpactColor(co2) {
  if (co2 < 0.5) return "#4ade80";
  if (co2 < 1.5) return "#a3e635";
  if (co2 < 2.5) return "#fbbf24";
  return "#f87171";
}

export function getImpactLabel(co2) {
  if (co2 < 0.5) return "Very Low";
  if (co2 < 1.5) return "Low";
  if (co2 < 2.5) return "Moderate";
  if (co2 < 4.0) return "High";
  return "Very High";
}

export function formatCO2(value) {
  return `${value.toFixed(1)} kg`;
}

export function calcSaved(total, average = 6.5) {
  return Math.max(0, average - total).toFixed(1);
}

export function calcEcoScore(log) {
  if (!log.length) return 100;
  const total = log.reduce((s, e) => s + e.co2, 0);
  // Score: 100 at 0 kg, 0 at 10 kg+
  return Math.max(0, Math.round(100 - (total / 10) * 100));
}