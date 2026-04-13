import { useState } from "react";
import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import Btn from "../components/common/Btn";
import FormInput from "../components/common/FormInput";
import Icon from "../components/common/Icon";

export default function SignupPage() {
  const { signup, setRoute, state } = useApp();
  const t = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!email.includes("@")) e.email = "Enter a valid email.";
    if (password.length < 6) e.password = "Password must be at least 6 characters.";
    if (password !== confirm) e.confirm = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSignup() {
    if (!validate()) return;
    await signup(name, email, password);
  }

  return (
    <div style={{ minHeight: "100vh", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: t.nav, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Icon name="notes" size={26} color="#fff" />
          </div>
          <h1 style={{ margin: "0 0 6px", fontFamily: "'Lora', Georgia, serif", fontSize: 28, fontWeight: 700, color: t.text }}>Smart Notes</h1>
          <p style={{ color: t.sub, margin: 0, fontSize: 14 }}>Join thousands organizing their thoughts</p>
        </div>

        <div style={{ background: t.card, borderRadius: 16, padding: "32px 28px", border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <h2 style={{ margin: "0 0 22px", fontSize: 20, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>Create account</h2>
          {state.auth.error && (
            <div style={{ background: t.dangerBg, border: `1px solid ${t.danger}33`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: t.danger, fontSize: 13 }}>
              {state.auth.error}
            </div>
          )}
          <FormInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" error={errors.name} icon="user" />
          <FormInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" error={errors.email} />
          <FormInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" error={errors.password} />
          <FormInput
            label="Confirm Password"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat password"
            error={errors.confirm}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSignup();
            }}
          />
          <Btn onClick={handleSignup} loading={state.auth.loading} style={{ width: "100%", justifyContent: "center", marginBottom: 16 }}>
            Create account
          </Btn>
          <p style={{ textAlign: "center", margin: 0, fontSize: 14, color: t.sub }}>
            Already have an account?{" "}
            <button onClick={() => setRoute("login")} style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600, fontSize: 14, padding: 0 }}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
