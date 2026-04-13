import { initials } from "../../utils/helpers";
import { useTheme } from "../../hooks/useTheme";

export default function Avatar({ user, size = 38, style: extraStyle = {} }) {
  const t = useTheme();

  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt="avatar"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          ...extraStyle,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: t.accent + "33",
        color: t.accentText,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: size * 0.38,
        fontFamily: "'Lora', serif",
        ...extraStyle,
      }}
    >
      {initials(user?.name || "?")}
    </div>
  );
}
