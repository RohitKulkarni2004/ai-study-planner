import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Logo from "../components/ui/Logo";
import ThemeToggle from "../components/ui/ThemeToggle";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ background: "var(--bg-base)" }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{
          background: "radial-gradient(at 15% 20%, rgba(99,102,241,0.15) 0%, transparent 45%), " +
                      "radial-gradient(at 85% 80%, rgba(139,92,246,0.12) 0%, transparent 45%)",
        }} />
      <header className="relative z-10 flex items-center justify-between px-6 py-5">
        <Link to="/"><Logo size="md" /></Link>
        <ThemeToggle />
      </header>
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </main>
      <footer className="relative z-10 text-center py-5 px-6">
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} AI Study Planner. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default AuthLayout;
