import { useEffect, useRef, useState } from "react";
import { useApp } from "../../context/useApp";
import { useTheme } from "../../hooks/useTheme";
import Btn from "../common/Btn";
import FormInput from "../common/FormInput";
import Icon from "../common/Icon";
import TagBadge from "../common/TagBadge";

export default function NoteModal({ note, onClose }) {
  const { addNote, updateNote } = useApp();
  const t = useTheme();
  const isEdit = !!note?.id;
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState(note?.tags || []);
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState({});
  const autoSaveRef = useRef(null);

  useEffect(() => {
    if (!isEdit || !title) return undefined;
    clearTimeout(autoSaveRef.current);
    autoSaveRef.current = setTimeout(() => {
      if (title.trim()) updateNote({ ...note, title, content, tags });
    }, 2000);
    return () => clearTimeout(autoSaveRef.current);
  }, [isEdit, note, title, content, tags, updateNote]);

  function addTag() {
    const nextTag = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (nextTag && !tags.includes(nextTag)) {
      setTags([...tags, nextTag]);
      setTagInput("");
    }
  }

  function removeTag(tag) {
    setTags(tags.filter((tValue) => tValue !== tag));
  }

  function validate() {
    const e = {};
    if (!title.trim()) e.title = "Title is required.";
    if (!content.trim()) e.content = "Content is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSave() {
    if (!validate()) return;
    if (isEdit) {
      updateNote({ ...note, title, content, tags });
    } else {
      addNote(title, content, tags);
    }
    onClose();
  }

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: t.card,
          borderRadius: 16,
          width: "100%",
          maxWidth: 580,
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 24px 48px rgba(0,0,0,0.24)",
          border: `1px solid ${t.border}`,
        }}
      >
        <div style={{ padding: "20px 24px 16px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>
            {isEdit ? "Edit Note" : "New Note"}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: t.sub }}>
            <Icon name="x" size={20} color={t.sub} />
          </button>
        </div>

        <div style={{ padding: "20px 24px" }}>
          <FormInput label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title..." error={errors.title} />
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.sub, marginBottom: 6 }}>Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note here..."
              style={{
                width: "100%",
                minHeight: 180,
                background: t.input,
                color: t.text,
                border: `1px solid ${errors.content ? t.danger : t.inputBorder}`,
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 14,
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box",
                fontFamily: "inherit",
                lineHeight: 1.6,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = t.accent;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.content ? t.danger : t.inputBorder;
              }}
            />
            {errors.content && <p style={{ color: t.danger, fontSize: 12, marginTop: 4 }}>{errors.content}</p>}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.sub, marginBottom: 6 }}>Tags</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {tags.map((tag) => (
                <TagBadge key={tag} tag={tag} onRemove={removeTag} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add tag and press Enter..."
                style={{
                  flex: 1,
                  background: t.input,
                  color: t.text,
                  border: `1px solid ${t.inputBorder}`,
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 13,
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              <Btn onClick={addTag} variant="outline" size="sm" icon="tag">
                Add
              </Btn>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Btn onClick={onClose} variant="outline">
              Cancel
            </Btn>
            <Btn onClick={handleSave} variant="primary" icon="check">
              {isEdit ? "Save Changes" : "Create Note"}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
