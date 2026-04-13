import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import { initials } from "../utils/helpers";
import Btn from "../components/common/Btn";
import FormInput from "../components/common/FormInput";
import Icon from "../components/common/Icon";

export default function ProfilePage() {
  const { state, updateProfile, changePassword, clearAuthError } = useApp();
  const t = useTheme();
  const profile = state.profile.data;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [avatarPreview, setAvatarPreview] = useState(profile?.avatar || null);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const fileRef = useRef(null);

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  function handleSave() {
    if (!name.trim()) return;
    updateProfile({ name, bio, avatar: avatarPreview });
    setEditing(false);
  }

  function handleCancel() {
    setName(profile?.name || "");
    setBio(profile?.bio || "");
    setAvatarPreview(profile?.avatar || null);
    setEditing(false);
  }

  function validatePasswordForm() {
    const nextErrors = {};
    if (passwordForm.currentPassword.length < 6) {
      nextErrors.currentPassword = "Enter your current password.";
    }
    if (passwordForm.newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters.";
    }
    if (passwordForm.newPassword === passwordForm.currentPassword) {
      nextErrors.newPassword = "Choose a different password.";
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    setPasswordErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handlePasswordChange() {
    if (!validatePasswordForm()) return;
    const result = await changePassword(
      passwordForm.currentPassword,
      passwordForm.newPassword,
    );
    if (result?.ok) {
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setPasswordErrors({});
    }
  }

  const notes = state.notes.list;
  const totalTags = [...new Set(notes.flatMap((n) => n.tags))].length;

  return (
    <div style={{ padding: "28px 32px", maxWidth: 680 }}>
      <h1 style={{ margin: "0 0 24px", fontFamily: "'Lora', Georgia, serif", fontSize: 24, fontWeight: 700, color: t.text }}>Profile</h1>

      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px", boxShadow: t.shadow, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            {avatarPreview ? (
              <img src={avatarPreview} alt="avatar" style={{ width: 84, height: 84, borderRadius: "50%", objectFit: "cover", border: `3px solid ${t.accent}` }} />
            ) : (
              <div style={{ width: 84, height: 84, borderRadius: "50%", background: t.accent + "33", color: t.accentText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700, fontFamily: "'Lora', serif", border: `3px solid ${t.accent}` }}>
                {initials(name || profile?.name || "?")}
              </div>
            )}
            {editing && (
              <button onClick={() => fileRef.current?.click()} style={{ position: "absolute", bottom: 0, right: 0, width: 26, height: 26, background: t.nav, border: `2px solid ${t.card}`, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="camera" size={12} color="#fff" />
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: "none" }} />
          </div>

          <div style={{ flex: 1 }}>
            {editing ? (
              <>
                <FormInput label="Display Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.sub, marginBottom: 6 }}>Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={3}
                    style={{ width: "100%", background: t.input, color: t.text, border: `1px solid ${t.inputBorder}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, outline: "none", resize: "none", boxSizing: "border-box", fontFamily: "inherit" }}
                  />
                </div>
              </>
            ) : (
              <>
                <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>{profile?.name}</h2>
                <p style={{ margin: "0 0 8px", fontSize: 14, color: t.sub }}>{profile?.email}</p>
                {profile?.bio && <p style={{ margin: "0 0 8px", fontSize: 14, color: t.text, lineHeight: 1.6 }}>{profile.bio}</p>}
                <p style={{ margin: 0, fontSize: 12, color: t.sub }}>Member since {profile?.joinedAt}</p>
              </>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, borderTop: `1px solid ${t.border}`, paddingTop: 16 }}>
          {editing ? (
            <>
              <Btn onClick={handleSave} icon="check">
                Save Changes
              </Btn>
              <Btn onClick={handleCancel} variant="outline">
                Cancel
              </Btn>
            </>
          ) : (
            <Btn onClick={() => setEditing(true)} variant="outline" icon="edit">
              Edit Profile
            </Btn>
          )}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { label: "Notes", value: notes.length, icon: "notes", color: t.accent },
          {
            label: "Favorites",
            value: notes.filter((n) => n.favorite).length,
            icon: "heart",
            color: "#E91E63",
          },
          { label: "Tags", value: totalTags, icon: "tag", color: "#7B68EE" },
        ].map((s) => (
          <div key={s.label} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "16px", textAlign: "center", boxShadow: t.shadow }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, background: s.color + "20", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={16} color={s.color} />
              </div>
            </div>
            <p style={{ margin: "0 0 2px", fontSize: 22, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>{s.value}</p>
            <p style={{ margin: 0, fontSize: 12, color: t.sub }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px", boxShadow: t.shadow, marginTop: 20 }}>
        <div style={{ marginBottom: 18 }}>
          <h2 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>
            Change Password
          </h2>
          <p style={{ margin: 0, fontSize: 14, color: t.sub }}>
            Update your account password to keep your notes secure.
          </p>
        </div>

        {state.auth.error && (
          <div style={{ background: t.dangerBg, border: `1px solid ${t.danger}33`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: t.danger, fontSize: 13 }}>
            {state.auth.error}
          </div>
        )}

        <FormInput
          label="Current Password"
          type="password"
          value={passwordForm.currentPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              currentPassword: e.target.value,
            }))
          }
          placeholder="Current password"
          error={passwordErrors.currentPassword}
        />
        <FormInput
          label="New Password"
          type="password"
          value={passwordForm.newPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              newPassword: e.target.value,
            }))
          }
          placeholder="New password"
          error={passwordErrors.newPassword}
        />
        <FormInput
          label="Confirm New Password"
          type="password"
          value={passwordForm.confirmPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              confirmPassword: e.target.value,
            }))
          }
          placeholder="Repeat new password"
          error={passwordErrors.confirmPassword}
          onKeyDown={(e) => {
            if (e.key === "Enter") handlePasswordChange();
          }}
        />

        <Btn onClick={handlePasswordChange} loading={state.auth.loading} icon="check">
          Update Password
        </Btn>
      </div>
    </div>
  );
}
