import { useApp } from "../../context/useApp";
import { useTheme } from "../../hooks/useTheme";
import Icon from "./Icon";

export default function Toast() {
  const { state } = useApp();
  const t = useTheme();
  const toast = state.ui.toast;

  if (!toast) return null;

  const colors = {
    success: [t.success, t.successBg],
    danger: [t.danger, t.dangerBg],
    info: [t.accent, t.accentBg],
  };
  const [c, bg] = colors[toast.type] || colors.success;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: bg,
        border: `1px solid ${c}22`,
        borderLeft: `3px solid ${c}`,
        borderRadius: 10,
        padding: "12px 16px",
        boxShadow: t.shadow,
        maxWidth: 320,
        fontSize: 14,
        color: t.text,
        fontFamily: "'Lora', Georgia, serif",
        animation: "slideIn .25s ease",
      }}
    >
      <span style={{ color: c, flexShrink: 0 }}>
        <Icon name={toast.type === "danger" ? "alert" : "check"} size={16} color={c} />
      </span>
      {toast.msg}
    </div>
  );
}
