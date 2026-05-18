import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineBars3, HiOutlineMagnifyingGlass, HiOutlineBell,
  HiOutlineChevronDown, HiOutlineUser, HiOutlineCog6Tooth,
  HiOutlineArrowRightOnRectangle, HiOutlineSparkles,
} from "react-icons/hi2";
import { cn } from "../../utils/cn";
import ThemeToggle from "../ui/ThemeToggle";
import useAuthStore from "../../store/authStore";
import useUIStore from "../../store/uiStore";
import toast from "react-hot-toast";
import api from "../../services/api";

const PAGE_TITLES = {
  "/dashboard":      { title: "Dashboard",       subtitle: "Overview of your study activities" },
  "/schedule":       { title: "Schedule",        subtitle: "Manage your study sessions" },
  "/tasks":          { title: "Tasks",            subtitle: "Track your assignments" },
  "/notes":          { title: "Notes",            subtitle: "Your knowledge vault" },
  "/analytics":      { title: "Analytics",        subtitle: "Your progress at a glance" },
  "/pomodoro":       { title: "Focus Timer",      subtitle: "Stay focused and productive" },
  "/ai-advisor":     { title: "AI Advisor",       subtitle: "Personalized study recommendations" },
  "/tips":           { title: "Study Tips",       subtitle: "Boost your learning efficiency" },
  "/notifications":  { title: "Notifications",    subtitle: "Stay up to date" },
  "/settings":       { title: "Settings",         subtitle: "Customize your experience" },
};

const UserDropdown = ({ onClose }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await api.post("/auth/logout"); } catch (_) {}
    logout();
    onClose();
    navigate("/");
    toast.success("Logged out successfully");
  };

  const items = [
    { icon: HiOutlineUser,      label: "Profile",    action: () => { navigate("/settings"); onClose(); } },
    { icon: HiOutlineCog6Tooth, label: "Settings",   action: () => { navigate("/settings"); onClose(); } },
    { icon: HiOutlineSparkles,  label: "AI Advisor", action: () => { navigate("/ai-advisor"); onClose(); } },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.15 }}
      className="absolute right-0 top-full mt-2 w-56 rounded-xl overflow-hidden z-50"
      style={{ background: "var(--glass-bg)", backdropFilter: "blur(16px)",
        border: "1px solid var(--glass-border)", boxShadow: "var(--shadow-lg)" }}
    >
      <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{user?.name}</p>
        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{user?.email}</p>
      </div>
      <div className="p-1.5">
        {items.map(({ icon: Icon, label, action }) => (
          <button key={label} onClick={action}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left hover:bg-[var(--bg-overlay)]"
            style={{ color: "var(--text-secondary)" }}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>
      <div className="p-1.5 border-t" style={{ borderColor: "var(--border)" }}>
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors text-left">
          <HiOutlineArrowRightOnRectangle className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </motion.div>
  );
};

const Navbar = () => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const location = useLocation();
  const { user } = useAuthStore();
  const { toggleMobileSidebar } = useUIStore();
  const dropdownRef = useRef(null);
  const pageInfo = PAGE_TITLES[location.pathname] || { title: "AI Study Planner", subtitle: "Your intelligent learning companion" };

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="h-16 flex items-center gap-4 px-4 md:px-6 border-b sticky top-0 z-30"
      style={{ background: "var(--glass-bg)", backdropFilter: "blur(16px)", borderColor: "var(--border)" }}>

      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }}
        onClick={toggleMobileSidebar}
        className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center hover:bg-[var(--bg-overlay)] transition-colors"
        style={{ color: "var(--text-secondary)" }}>
        <HiOutlineBars3 className="w-5 h-5" />
      </motion.button>

      <div className="hidden md:block">
        <h1 className="text-base font-bold font-display" style={{ color: "var(--text-primary)" }}>{pageInfo.title}</h1>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{pageInfo.subtitle}</p>
      </div>

      <div className="flex-1" />

      <div className={cn("relative hidden sm:flex items-center gap-2 rounded-xl px-3.5 py-2 transition-all duration-200",
        searchFocused ? "ring-2 ring-brand-500 w-64" : "w-48 hover:w-56")}
        style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
        <HiOutlineMagnifyingGlass className="w-4 h-4 flex-shrink-0" style={{ color: "var(--text-muted)" }} />
        <input type="search" placeholder="Search..." value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
          className="bg-transparent outline-none text-sm w-full" style={{ color: "var(--text-primary)" }} />
      </div>

      <Link to="/notifications">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }}
          className="relative w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[var(--bg-overlay)] cursor-pointer transition-colors"
          style={{ color: "var(--text-secondary)" }}>
          <HiOutlineBell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full border-2"
            style={{ background: "#6366f1", borderColor: "var(--bg-base)" }} />
        </motion.div>
      </Link>

      <ThemeToggle />

      <div className="relative" ref={dropdownRef}>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={() => setUserMenuOpen((o) => !o)}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
            {user?.name?.slice(0, 2).toUpperCase() || "SP"}
          </div>
          <span className="hidden md:block text-sm font-medium max-w-24 truncate" style={{ color: "var(--text-primary)" }}>
            {user?.name?.split(" ")[0] || "Student"}
          </span>
          <motion.span animate={{ rotate: userMenuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}
            className="hidden md:block" style={{ color: "var(--text-muted)" }}>
            <HiOutlineChevronDown className="w-3.5 h-3.5" />
          </motion.span>
        </motion.button>
        <AnimatePresence>
          {userMenuOpen && <UserDropdown onClose={() => setUserMenuOpen(false)} />}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
