import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineHome, HiOutlineCalendarDays, HiOutlineClipboardDocumentList,
  HiOutlineLightBulb, HiOutlineDocumentText, HiOutlineChartBarSquare,
  HiOutlineBell, HiOutlineCog6Tooth, HiOutlineChevronLeft,
  HiOutlineChevronRight, HiOutlineClock, HiOutlineSparkles,
} from "react-icons/hi2";
import { cn } from "../../utils/cn";
import Logo from "../ui/Logo";
import useUIStore from "../../store/uiStore";
import useAuthStore from "../../store/authStore";

const navGroups = [
  {
    label: "Overview",
    items: [
      { to: "/dashboard",     label: "Dashboard",    icon: HiOutlineHome,                  badge: null },
      { to: "/analytics",     label: "Analytics",    icon: HiOutlineChartBarSquare,        badge: null },
    ],
  },
  {
    label: "Study",
    items: [
      { to: "/schedule",      label: "Schedule",     icon: HiOutlineCalendarDays,          badge: null },
      { to: "/tasks",         label: "Tasks",        icon: HiOutlineClipboardDocumentList, badge: "3"  },
      { to: "/notes",         label: "Notes",        icon: HiOutlineDocumentText,          badge: null },
      { to: "/pomodoro",      label: "Pomodoro",     icon: HiOutlineClock,                 badge: null },
    ],
  },
  {
    label: "AI Features",
    items: [
      { to: "/ai-advisor",    label: "AI Advisor",   icon: HiOutlineSparkles,              badge: "New" },
      { to: "/tips",          label: "Study Tips",   icon: HiOutlineLightBulb,             badge: null },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/notifications", label: "Notifications",icon: HiOutlineBell,                  badge: "2"  },
      { to: "/settings",      label: "Settings",     icon: HiOutlineCog6Tooth,             badge: null },
    ],
  },
];

const NavItem = ({ item, collapsed }) => {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => cn("nav-item group", isActive && "active")}
      title={collapsed ? item.label : undefined}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="sidebar-active-bar"
              className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-brand-500"
            />
          )}
          <span className={cn("flex-shrink-0 w-5 h-5 transition-colors", isActive ? "text-brand-500" : "text-current")}>
            <Icon className="w-full h-full" />
          </span>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="flex-1 truncate font-body font-medium text-sm"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>
          {item.badge && !collapsed && (
            <span className={cn("ml-auto flex-shrink-0 text-2xs font-bold px-1.5 py-0.5 rounded-full",
              item.badge === "New"
                ? "bg-gradient-to-r from-brand-500 to-violet-500 text-white"
                : "bg-brand-500/10 text-brand-500")}>
              {item.badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
};

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar, sidebarMobileOpen, closeMobileSidebar } = useUIStore();
  const { user } = useAuthStore();

  return (
    <>
      <AnimatePresence>
        {sidebarMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={closeMobileSidebar}
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "fixed top-0 left-0 h-full z-50 flex flex-col border-r border-default overflow-hidden",
          "transition-transform duration-300 lg:translate-x-0",
          sidebarMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        style={{ background: "var(--sidebar-bg)", backdropFilter: "blur(16px)" }}
      >
        <div className={cn("flex items-center h-16 flex-shrink-0 border-b border-default px-4",
          sidebarCollapsed ? "justify-center" : "justify-between")}>
          <Logo collapsed={sidebarCollapsed} size="md" />
          {!sidebarCollapsed && (
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={toggleSidebar}
              className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[var(--bg-overlay)] transition-colors"
              style={{ color: "var(--text-muted)" }}>
              <HiOutlineChevronLeft className="w-4 h-4" />
            </motion.button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <AnimatePresence initial={false}>
                {!sidebarCollapsed && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="text-2xs font-semibold uppercase tracking-widest px-3 mb-1.5"
                    style={{ color: "var(--text-muted)" }}>
                    {group.label}
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavItem key={item.to} item={item} collapsed={sidebarCollapsed} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex-shrink-0 border-t border-default p-3">
          <div className={cn("flex items-center gap-3 p-2.5 rounded-xl transition-colors cursor-pointer hover:bg-[var(--bg-overlay)]",
            sidebarCollapsed && "justify-center")}>
            <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
              {user?.name?.slice(0, 2).toUpperCase() || "SP"}
            </div>
            <AnimatePresence initial={false}>
              {!sidebarCollapsed && (
                <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }} transition={{ duration: 0.2 }} className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>
                    {user?.name || "Student"}
                  </p>
                  <p className="text-2xs truncate" style={{ color: "var(--text-muted)" }}>
                    {user?.email || "student@example.com"}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {sidebarCollapsed && (
          <div className="flex-shrink-0 border-t border-default p-3 flex justify-center">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={toggleSidebar}
              className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-[var(--bg-overlay)] transition-colors"
              style={{ color: "var(--text-muted)" }}>
              <HiOutlineChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </motion.aside>

      <motion.div
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className="hidden lg:block flex-shrink-0"
        aria-hidden="true"
      />
    </>
  );
};

export default Sidebar;
