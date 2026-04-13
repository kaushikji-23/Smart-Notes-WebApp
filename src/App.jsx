import { useEffect } from "react";
import { AppProvider } from "./context/AppContext";
import { useApp } from "./context/useApp";
import { useTheme } from "./hooks/useTheme";
import Toast from "./components/common/Toast";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import LoginPage from "./pages/LoginPage";
import NotesPage from "./pages/NotesPage";
import ProfilePage from "./pages/ProfilePage";
import SignupPage from "./pages/SignupPage";

function AppLayout() {
  const { route } = useApp();
  const t = useTheme();
  const pages = { dashboard: DashboardPage, notes: NotesPage, profile: ProfilePage };
  const Page = pages[route] || DashboardPage;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: t.bg, fontFamily: "'Lora', Georgia, serif", color: t.text }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Navbar />
        <main style={{ flex: 1, overflow: "auto" }}>
          <Page />
        </main>
      </div>
      <Toast />
    </div>
  );
}

function AppRouter() {
  const { state, route } = useApp();

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&display=swap');
      * { box-sizing: border-box; }
      body { margin: 0; }
      @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes spin { to { transform: rotate(360deg); } }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (!state.auth.token) {
    if (route === "signup") return <SignupPage />;
    if (route === "forgot-password") return <ForgotPasswordPage />;
    return <LoginPage />;
  }

  return <AppLayout />;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
