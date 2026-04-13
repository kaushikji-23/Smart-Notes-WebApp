import Icon from "./Icon";
import { useTheme } from "../../hooks/useTheme";

export default function FormInput({
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  icon,
  ...rest
}) {
  const t = useTheme();

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display: "block",
            fontSize: 13,
            fontWeight: 600,
            color: t.sub,
            marginBottom: 6,
            letterSpacing: 0.3,
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: 11,
              top: "50%",
              transform: "translateY(-50%)",
              color: t.sub,
              pointerEvents: "none",
            }}
          >
            <Icon name={icon} size={15} color={t.sub} />
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          {...rest}
          style={{
            width: "100%",
            background: t.input,
            color: t.text,
            border: `1px solid ${error ? t.danger : t.inputBorder}`,
            borderRadius: 8,
            padding: icon ? "10px 12px 10px 36px" : "10px 12px",
            fontSize: 14,
            outline: "none",
            boxSizing: "border-box",
            fontFamily: "inherit",
            transition: "border .15s",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = t.accent;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error ? t.danger : t.inputBorder;
          }}
        />
      </div>
      {error && <p style={{ color: t.danger, fontSize: 12, marginTop: 4 }}>{error}</p>}
    </div>
  );
}
