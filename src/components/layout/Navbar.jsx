import { useApp } from "../../context/useApp";
import { useTheme } from "../../hooks/useTheme";
import Avatar from "../common/Avatar";
import Icon from "../common/Icon";

export default function Navbar() {
  const { state, dispatch, setRoute } = useApp();
  const t = useTheme();

  return (
    <header
      style={{
        height: 56,
        background: t.card,
        borderBottom: `1px solid ${t.border}`,
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        gap: 12,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <button
        onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
        style={{ background: "none", border: "none", cursor: "pointer", color: t.sub, padding: 4, borderRadius: 6, display: "flex" }}
      >
        <Icon name="menu" size={20} color={t.sub} />
      </button>
      <div style={{ flex: 1 }} />
      <button
        onClick={() => dispatch({ type: "TOGGLE_DARK" })}
        style={{ background: "none", border: `1px solid ${t.border}`, cursor: "pointer", color: t.sub, padding: 7, borderRadius: 8, display: "flex" }}
      >
        <Icon name={state.ui.dark ? "sun" : "moon"} size={16} color={t.sub} />
      </button>
      <button onClick={() => setRoute("profile")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <Avatar user={state.auth.user} size={32} />
      </button>
    </header>
  );
}
