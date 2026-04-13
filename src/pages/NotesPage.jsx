import { useMemo, useState } from "react";
import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import Btn from "../components/common/Btn";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Icon from "../components/common/Icon";
import NoteCard from "../components/notes/NoteCard";
import NoteModal from "../components/notes/NoteModal";

export default function NotesPage() {
  const { state, dispatch, deleteNote } = useApp();
  const t = useTheme();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [tagFilter, setTagFilter] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const view = state.ui.view;

  const allTags = useMemo(
    () => [...new Set(state.notes.list.flatMap((n) => n.tags))],
    [state.notes.list],
  );

  const filtered = useMemo(() => {
    let notes = [...state.notes.list];
    if (filter === "pinned") notes = notes.filter((n) => n.pinned);
    if (filter === "favorites") notes = notes.filter((n) => n.favorite);
    if (tagFilter) notes = notes.filter((n) => n.tags.includes(tagFilter));
    if (search.trim()) {
      const q = search.toLowerCase();
      notes = notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((tag) => tag.includes(q)),
      );
    }
    notes.sort((a, b) =>
      sort === "newest"
        ? b.createdAt - a.createdAt
        : sort === "oldest"
          ? a.createdAt - b.createdAt
          : b.updatedAt - a.updatedAt,
    );
    notes.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    return notes;
  }, [state.notes.list, filter, sort, search, tagFilter]);

  return (
    <div style={{ padding: "24px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ margin: 0, fontFamily: "'Lora', Georgia, serif", fontSize: 24, fontWeight: 700, color: t.text }}>My Notes</h1>
        <Btn onClick={() => setModal("create")} icon="plus">
          New Note
        </Btn>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 220px", minWidth: 200 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
            <Icon name="search" size={15} color={t.sub} />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            style={{ width: "100%", paddingLeft: 34, paddingRight: 12, paddingTop: 9, paddingBottom: 9, background: t.card, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
            onFocus={(e) => {
              e.target.style.borderColor = t.accent;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = t.border;
            }}
          />
        </div>

        <div style={{ display: "flex", background: t.card, border: `1px solid ${t.border}`, borderRadius: 8, overflow: "hidden" }}>
          {[
            ["all", "All"],
            ["pinned", "Pinned"],
            ["favorites", "Favorites"],
          ].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              style={{
                padding: "8px 14px",
                border: "none",
                cursor: "pointer",
                background: filter === val ? t.nav : "transparent",
                color: filter === val ? t.navText : t.sub,
                fontSize: 13,
                fontWeight: filter === val ? 700 : 500,
                fontFamily: "inherit",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {allTags.length > 0 && (
          <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)} style={{ padding: "8px 12px", background: t.card, color: t.text, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
            <option value="">All tags</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        )}

        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: "8px 12px", background: t.card, color: t.text, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="updated">Last updated</option>
        </select>

        <div style={{ display: "flex", gap: 4 }}>
          <button onClick={() => dispatch({ type: "SET_VIEW", view: "grid" })} style={{ padding: 8, background: view === "grid" ? t.accent + "22" : "transparent", border: `1px solid ${t.border}`, borderRadius: 6, cursor: "pointer", color: view === "grid" ? t.accent : t.sub }}>
            <Icon name="grid" size={15} color={view === "grid" ? t.accent : t.sub} />
          </button>
          <button onClick={() => dispatch({ type: "SET_VIEW", view: "list" })} style={{ padding: 8, background: view === "list" ? t.accent + "22" : "transparent", border: `1px solid ${t.border}`, borderRadius: 6, cursor: "pointer", color: view === "list" ? t.accent : t.sub }}>
            <Icon name="list" size={15} color={view === "list" ? t.accent : t.sub} />
          </button>
        </div>
      </div>

      <p style={{ margin: "0 0 14px", fontSize: 13, color: t.sub }}>
        {filtered.length} note{filtered.length !== 1 ? "s" : ""}
        {search ? ` matching "${search}"` : ""}
      </p>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", background: t.card, borderRadius: 14, border: `1px dashed ${t.border}` }}>
          <Icon name="notes" size={48} color={t.sub} />
          <p style={{ color: t.sub, marginTop: 12, fontSize: 15 }}>
            {search ? "No notes match your search." : "No notes here yet."}
          </p>
          {!search && (
            <Btn onClick={() => setModal("create")} style={{ marginTop: 12 }} icon="plus">
              Create Note
            </Btn>
          )}
        </div>
      ) : (
        <div
          style={
            view === "grid"
              ? {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: 16,
                }
              : { display: "flex", flexDirection: "column", gap: 10 }
          }
        >
          {filtered.map((note) => (
            <NoteCard key={note.id} note={note} view={view} onEdit={(n) => setModal(n)} onDelete={(id) => setConfirmId(id)} />
          ))}
        </div>
      )}

      {modal && <NoteModal note={modal === "create" ? null : modal} onClose={() => setModal(null)} />}
      {confirmId && (
        <ConfirmDialog
          message="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={() => {
            deleteNote(confirmId);
            setConfirmId(null);
          }}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}
