import Icon from "./Icon";
import { useTheme } from "../../hooks/useTheme";

export default function Btn({
  children,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  disabled,
  style: extra = {},
  loading,
}) {
  const t = useTheme();
  const styles = {
    primary: { background: t.nav, color: t.navText, border: "none" },
    outline: { background: "transparent", color: t.text, border: `1px solid ${t.border}` },
    danger: { background: t.dangerBg, color: t.danger, border: `1px solid ${t.danger}44` },
    ghost: { background: "transparent", color: t.sub, border: "none" },
    accent: { background: t.accent, color: "#fff", border: "none" },
  };
  const pads = { sm: "6px 12px", md: "9px 18px", lg: "12px 24px" };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: pads[size],
        borderRadius: 8,
        fontSize: size === "sm" ? 12 : 14,
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        transition: "opacity .15s, transform .1s",
        fontFamily: "inherit",
        ...styles[variant],
        ...extra,
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.opacity = "0.85";
      }}
      onMouseLeave={(e) => {
        if (!disabled) e.currentTarget.style.opacity = "1";
      }}
    >
      {loading ? (
        <span
          style={{
            display: "inline-block",
            width: 14,
            height: 14,
            border: "2px solid currentColor",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin .7s linear infinite",
          }}
        />
      ) : (
        icon && <Icon name={icon} size={14} color="currentColor" />
      )}
      {children}
    </button>
  );
}
