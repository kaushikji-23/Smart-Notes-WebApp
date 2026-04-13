import { useEffect, useState } from "react";
import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import Btn from "../components/common/Btn";
import FormInput from "../components/common/FormInput";
import Icon from "../components/common/Icon";
import { getDemoUser } from "../utils/helpers";

export default function LoginPage() {
  const { login, setRoute, state, clearAuthError } = useApp();
  const t = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  function validate() {
    const e = {};
    if (!email.includes("@")) e.email = "Enter a valid email.";
    if (password.length < 6) e.password = "Password must be at least 6 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;
    await login(email, password);
  }

  function fillDemo() {
    const demoUser = getDemoUser();
    setEmail(demoUser.email);
    setPassword(demoUser.password);
  }

  return (
    <div style={{ minHeight: "100vh", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: t.nav, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Icon name="notes" size={26} color="#fff" />
          </div>
          <h1 style={{ margin: "0 0 6px", fontFamily: "'Lora', Georgia, serif", fontSize: 28, fontWeight: 700, color: t.text }}>Smart Notes</h1>
          <p style={{ color: t.sub, margin: 0, fontSize: 14 }}>Your thoughts, organized beautifully</p>
        </div>

        <div style={{ background: t.card, borderRadius: 16, padding: "32px 28px", border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <h2 style={{ margin: "0 0 22px", fontSize: 20, fontWeight: 700, color: t.text, fontFamily: "'Lora', serif" }}>Sign in</h2>
          {state.auth.error && (
            <div style={{ background: t.dangerBg, border: `1px solid ${t.danger}33`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: t.danger, fontSize: 13 }}>
              {state.auth.error}
            </div>
          )}
          <FormInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" error={errors.email} icon="user" />
          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="........"
            error={errors.password}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
          />
          <Btn onClick={handleLogin} loading={state.auth.loading} style={{ width: "100%", justifyContent: "center", marginBottom: 12 }}>
            Sign in
          </Btn>
          <Btn onClick={fillDemo} variant="outline" style={{ width: "100%", justifyContent: "center", marginBottom: 20 }}>
            Use demo credentials
          </Btn>
          <div style={{ textAlign: "right", marginBottom: 20 }}>
            <button onClick={() => setRoute("forgot-password")} style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600, fontSize: 13, padding: 0 }}>
              Forgot password?
            </button>
          </div>
          <p style={{ textAlign: "center", margin: 0, fontSize: 14, color: t.sub }}>
            No account?{" "}
            <button onClick={() => setRoute("signup")} style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600, fontSize: 14, padding: 0 }}>
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
