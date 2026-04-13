import { useApp } from "../../context/useApp";
import { useTheme } from "../../hooks/useTheme";
import Avatar from "../common/Avatar";
import Icon from "../common/Icon";

export default function Sidebar() {
  const { state, setRoute, logout, route } = useApp();
  const t = useTheme();
  const { sidebarOpen } = state.ui;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "home" },
    { id: "notes", label: "My Notes", icon: "notes" },
    { id: "profile", label: "Profile", icon: "user" },
  ];

  if (!sidebarOpen) return null;

  return (
    <aside
      style={{
        width: 220,
        flexShrink: 0,
        background: t.sidebar,
        borderRight: `1px solid ${t.border}`,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: t.accent,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="notes" size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 700, fontSize: 17, color: t.text }}>
            Smart Notes
          </span>
        </div>
      </div>

      <div style={{ padding: "16px 16px 12px", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar user={state.auth.user} size={36} />
          <div style={{ overflow: "hidden" }}>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 700,
                color: t.text,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {state.auth.user?.name}
            </p>
            <p style={{ margin: 0, fontSize: 11, color: t.sub }}>{state.notes.list.length} notes</p>
          </div>
        </div>
      </div>

      <nav style={{ padding: "12px 10px", flex: 1 }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setRoute(item.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              width: "100%",
              padding: "9px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: route === item.id ? t.accent + "22" : "transparent",
              color: route === item.id ? t.accentText : t.sub,
              fontWeight: route === item.id ? 700 : 500,
              fontSize: 14,
              marginBottom: 2,
              fontFamily: "inherit",
            }}
          >
            <Icon name={item.icon} size={17} color={route === item.id ? t.accent : t.sub} />
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: "12px 10px", borderTop: `1px solid ${t.border}` }}>
        <button
          onClick={logout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            width: "100%",
            padding: "9px 12px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            background: "transparent",
            color: t.sub,
            fontSize: 14,
            fontFamily: "inherit",
          }}
        >
          <Icon name="logout" size={16} color={t.sub} />
          Logout
        </button>
      </div>
    </aside>
  );
}
