import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import Btn from "../components/common/Btn";
import Icon from "../components/common/Icon";
import TagBadge from "../components/common/TagBadge";
import { timeAgo } from "../utils/helpers";

export default function DashboardPage() {
  const { state, setRoute } = useApp();
  const t = useTheme();
  const notes = state.notes.list;
  const pinned = notes.filter((n) => n.pinned);
  const favs = notes.filter((n) => n.favorite);
  const recent = [...notes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);

  const stats = [
    { label: "Total Notes", value: notes.length, icon: "notes", color: t.accent },
    { label: "Pinned", value: pinned.length, icon: "pin", color: "#7B68EE" },
    { label: "Favorites", value: favs.length, icon: "heart", color: "#E91E63" },
    {
      label: "Tags Used",
      value: [...new Set(notes.flatMap((n) => n.tags))].length,
      icon: "tag",
      color: "#2ECC71",
    },
  ];

  return (
    <div style={{ padding: "28px 32px", maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 4px", fontFamily: "'Lora', Georgia, serif", fontSize: 26, fontWeight: 700, color: t.text }}>
          Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"},{" "}
          <span style={{ color: t.accent }}>{state.auth.user?.name?.split(" ")[0]}</span>
        </h1>
        <p style={{ margin: 0, color: t.sub, fontSize: 14 }}>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 32 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "18px 20px", boxShadow: t.shadow }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, background: s.color + "20", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={18} color={s.color} />
              </div>
            </div>
            <p style={{ margin: "0 0 2px", fontSize: 28, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>{s.value}</p>
            <p style={{ margin: 0, fontSize: 12, color: t.sub, fontWeight: 500 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>Recent Notes</h2>
          <button onClick={() => setRoute("notes")} style={{ background: "none", border: "none", cursor: "pointer", color: t.accent, fontSize: 13, fontWeight: 600 }}>
            View all {"->"}
          </button>
        </div>
        {recent.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", background: t.card, borderRadius: 12, border: `1px dashed ${t.border}` }}>
            <Icon name="notes" size={40} color={t.sub} />
            <p style={{ color: t.sub, marginTop: 12 }}>No notes yet. Create your first note!</p>
            <Btn onClick={() => setRoute("notes")} style={{ marginTop: 8 }}>
              Create Note
            </Btn>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {recent.map((note) => (
              <div
                key={note.id}
                onClick={() => setRoute("notes")}
                style={{
                  background: note.pinned ? t.pinned : t.card,
                  border: `1px solid ${t.border}`,
                  borderRadius: 10,
                  padding: "14px 16px",
                  cursor: "pointer",
                  transition: "transform .15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
              >
                <h4 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {note.title}
                </h4>
                <p style={{ margin: "0 0 8px", fontSize: 12, color: t.sub, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {note.content}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: 4 }}>{note.tags.slice(0, 2).map((tag) => <TagBadge key={tag} tag={tag} />)}</div>
                  <span style={{ fontSize: 11, color: t.sub }}>{timeAgo(note.updatedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
