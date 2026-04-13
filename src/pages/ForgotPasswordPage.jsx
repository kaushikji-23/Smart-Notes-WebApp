import { useEffect, useState } from "react";
import { useApp } from "../context/useApp";
import { useTheme } from "../hooks/useTheme";
import Btn from "../components/common/Btn";
import FormInput from "../components/common/FormInput";
import Icon from "../components/common/Icon";

export default function ForgotPasswordPage() {
  const { forgotPassword, setRoute, state, clearAuthError } = useApp();
  const t = useTheme();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [resetResult, setResetResult] = useState(null);

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  function validate() {
    const nextErrors = {};
    if (!email.includes("@")) nextErrors.email = "Enter a valid email.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    const result = await forgotPassword(email);
    if (result?.ok) {
      setResetResult(result);
    } else {
      setResetResult(null);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: t.nav, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Icon name="lock" size={24} color="#fff" />
          </div>
          <h1 style={{ margin: "0 0 6px", fontFamily: "'Lora', Georgia, serif", fontSize: 28, fontWeight: 700, color: t.text }}>Reset password</h1>
          <p style={{ color: t.sub, margin: 0, fontSize: 14 }}>
            Enter your email to generate a temporary password
          </p>
        </div>

        <div style={{ background: t.card, borderRadius: 16, padding: "32px 28px", border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          {state.auth.error && (
            <div style={{ background: t.dangerBg, border: `1px solid ${t.danger}33`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: t.danger, fontSize: 13 }}>
              {state.auth.error}
            </div>
          )}

          {resetResult && (
            <div style={{ background: t.accentBg, border: `1px solid ${t.accent}33`, borderRadius: 10, padding: "14px 16px", marginBottom: 18, color: t.text }}>
              <p style={{ margin: "0 0 8px", fontSize: 13, color: t.sub }}>
                Temporary password for {resetResult.userName}:
              </p>
              <p style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: t.text, letterSpacing: 0.5 }}>
                {resetResult.tempPassword}
              </p>
              <p style={{ margin: 0, fontSize: 12, color: t.sub }}>
                This demo app shows the temporary password here because no email service is connected.
              </p>
            </div>
          )}

          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            error={errors.email}
            icon="user"
          />

          <Btn onClick={handleSubmit} loading={state.auth.loading} style={{ width: "100%", justifyContent: "center", marginBottom: 16 }}>
            Generate temporary password
          </Btn>

          <p style={{ textAlign: "center", margin: 0, fontSize: 14, color: t.sub }}>
            Remembered it?{" "}
            <button onClick={() => setRoute("login")} style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600, fontSize: 14, padding: 0 }}>
              Back to sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
