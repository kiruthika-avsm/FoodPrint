export default function ImpactBar({ value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div
      style={{
        background: "#1a1a2e",
        borderRadius: 6,
        height: 6,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: color,
          borderRadius: 6,
          transition: "width 0.8s ease",
        }}
      />
    </div>
  );
}