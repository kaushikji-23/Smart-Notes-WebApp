export default function TagBadge({ tag, onRemove }) {
  const colors = {
    work: "#4A90D9",
    personal: "#7B68EE",
    dev: "#2ECC71",
    planning: "#E67E22",
    reading: "#E91E63",
    food: "#FF5722",
  };
  const c = colors[tag] || "#888";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        background: c + "22",
        color: c,
        border: `1px solid ${c}44`,
        borderRadius: 20,
        padding: "2px 8px",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: 0.3,
      }}
    >
      {tag}
      {onRemove && (
        <button
          onClick={() => onRemove(tag)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: c,
            padding: 0,
            lineHeight: 1,
            marginLeft: 2,
          }}
        >
          x
        </button>
      )}
    </span>
  );
}
