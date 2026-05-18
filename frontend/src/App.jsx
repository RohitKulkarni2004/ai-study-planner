import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import useThemeStore from "./store/themeStore";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import PublicRoute from "./components/layout/PublicRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

const Dashboard    = lazy(() => import("./pages/Dashboard"));
const Schedule     = lazy(() => import("./pages/Schedule"));
const Tasks        = lazy(() => import("./pages/Tasks"));
const Notes        = lazy(() => import("./pages/Notes"));
const Analytics    = lazy(() => import("./pages/Analytics"));
const Pomodoro     = lazy(() => import("./pages/Pomodoro"));
const Placeholder  = lazy(() => import("./pages/PlaceholderPage"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-xl animate-pulse" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }} />
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>Loading…</p>
    </div>
  </div>
);

function App() {
  const { initTheme } = useThemeStore();
  useEffect(() => { initTheme(); }, []);

  return (
    <>
      <Toaster position="top-right" gutter={8} toastOptions={{
        duration: 4000,
        style: { background: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "14px", fontFamily: "'DM Sans', sans-serif", boxShadow: "var(--shadow-lg)" },
        success: { iconTheme: { primary: "#10b981", secondary: "white" } },
        error: { iconTheme: { primary: "#ef4444", secondary: "white" } },
      }} />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<AuthLayout />}>
            <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          </Route>
          <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route path="/dashboard"     element={<Dashboard />} />
            <Route path="/schedule"      element={<Schedule />} />
            <Route path="/tasks"         element={<Tasks />} />
            <Route path="/notes"         element={<Notes />} />
            <Route path="/analytics"     element={<Analytics />} />
            <Route path="/pomodoro"      element={<Pomodoro />} />
            <Route path="/ai-advisor"    element={<Placeholder title="AI Advisor" description="AI-powered study recommendations coming in Phase 3." />} />
            <Route path="/tips"          element={<Placeholder title="Study Tips" description="Curated tips coming in Phase 3." />} />
            <Route path="/notifications" element={<Placeholder title="Notifications" description="Deadline reminders coming in Phase 3." />} />
            <Route path="/settings"      element={<Placeholder title="Settings" description="Profile settings coming in Phase 3." />} />
          </Route>
          <Route path="/404" element={<NotFound />} />
          <Route path="*"    element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
