import { useTheme } from "../../hooks/useTheme";
import Btn from "./Btn";

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  const t = useTheme();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: t.card,
          borderRadius: 14,
          padding: 28,
          maxWidth: 360,
          width: "90%",
          boxShadow: "0 16px 40px rgba(0,0,0,0.2)",
          border: `1px solid ${t.border}`,
        }}
      >
        <h3 style={{ margin: "0 0 10px", color: t.text, fontSize: 16, fontFamily: "'Lora', serif" }}>
          Confirm Delete
        </h3>
        <p style={{ color: t.sub, fontSize: 14, margin: "0 0 20px" }}>{message}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Btn onClick={onCancel} variant="outline">
            Cancel
          </Btn>
          <Btn onClick={onConfirm} variant="danger" icon="trash">
            Delete
          </Btn>
        </div>
      </div>
    </div>
  );
}
