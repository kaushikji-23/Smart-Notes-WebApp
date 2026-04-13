import { useApp } from "../../context/useApp";
import { useTheme } from "../../hooks/useTheme";
import { timeAgo } from "../../utils/helpers";
import Icon from "../common/Icon";
import TagBadge from "../common/TagBadge";

export default function NoteCard({ note, onEdit, onDelete, view }) {
  const { togglePin, toggleFav } = useApp();
  const t = useTheme();
  const isGrid = view === "grid";

  return (
    <div
      style={{
        background: note.pinned ? t.pinned : t.card,
        border: `1px solid ${t.border}`,
        borderRadius: 12,
        padding: isGrid ? "16px" : "14px 18px",
        boxShadow: t.shadow,
        transition: "transform .15s, box-shadow .15s",
        cursor: "default",
        position: "relative",
        display: "flex",
        flexDirection: isGrid ? "column" : "row",
        gap: isGrid ? 10 : 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = t.shadow;
      }}
    >
      {note.pinned && (
        <span style={{ position: "absolute", top: 10, right: 10, color: t.accent }}>
          <Icon name="pin" size={13} color={t.accent} />
        </span>
      )}

      <div style={{ flex: 1 }}>
        <h3
          style={{
            margin: "0 0 6px",
            fontSize: 15,
            fontWeight: 700,
            color: t.text,
            fontFamily: "'Lora', serif",
            paddingRight: note.pinned ? 20 : 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {note.title || "Untitled"}
        </h3>
        <p
          style={{
            margin: "0 0 10px",
            fontSize: 13,
            color: t.sub,
            lineHeight: 1.55,
            display: "-webkit-box",
            WebkitLineClamp: isGrid ? 3 : 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {note.content || "No content"}
        </p>
        {note.tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
            {note.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}
        <p style={{ margin: 0, fontSize: 11, color: t.sub }}>{timeAgo(note.updatedAt)}</p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          marginTop: isGrid ? 12 : 0,
          justifyContent: isGrid ? "flex-start" : "flex-end",
          borderTop: isGrid ? `1px solid ${t.border}` : "none",
          paddingTop: isGrid ? 10 : 0,
        }}
      >
        <button onClick={() => toggleFav(note)} title="Favorite" style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: note.favorite ? "#E91E63" : t.sub }}>
          <Icon name="heart" size={14} color={note.favorite ? "#E91E63" : t.sub} />
        </button>
        <button onClick={() => togglePin(note)} title="Pin" style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: note.pinned ? t.accent : t.sub }}>
          <Icon name="pin" size={14} color={note.pinned ? t.accent : t.sub} />
        </button>
        <button onClick={() => onEdit(note)} title="Edit" style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: t.sub }}>
          <Icon name="edit" size={14} color={t.sub} />
        </button>
        <button onClick={() => onDelete(note.id)} title="Delete" style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: t.danger }}>
          <Icon name="trash" size={14} color={t.danger} />
        </button>
      </div>
    </div>
  );
}
