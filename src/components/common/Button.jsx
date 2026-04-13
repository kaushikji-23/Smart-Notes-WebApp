export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 16px",
        borderRadius: 8,
        border: "none",
        background: "#2C2B28",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}