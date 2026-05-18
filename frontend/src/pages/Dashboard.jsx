import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { HiOutlineClock, HiOutlineCheckCircle, HiOutlineFire, HiOutlineChartBarSquare, HiOutlineCalendarDays, HiOutlineClipboardDocumentList, HiOutlineDocumentText, HiOutlineSparkles, HiOutlineArrowRight, HiOutlineExclamationTriangle } from "react-icons/hi2";
import { analyticsService } from "../services/features";
import useAuthStore from "../store/authStore";
import { cn } from "../utils/cn";
import toast from "react-hot-toast";

const COLORS = ["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b","#ec4899"];

const StatCard = ({ icon: Icon, label, value, sub, color, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }} className="glass-card p-5">
    <div className="flex items-center justify-between mb-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + "18" }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      {sub && <span className="text-xs px-2 py-1 rounded-full" style={{ background: color + "15", color }}>{sub}</span>}
    </div>
    <p className="text-2xl font-display font-bold mb-0.5" style={{ color: "var(--text-primary)" }}>{value}</p>
    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</p>
  </motion.div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-sm">
        <p style={{ color: "var(--text-secondary)" }}>{label}</p>
        <p className="font-bold" style={{ color: "#6366f1" }}>{payload[0].value}h</p>
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const { user } = useAuthStore();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await analyticsService.getDashboard();
        setData(res.data.data);
      } catch { toast.error("Failed to load dashboard"); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const stats = data ? [
    { icon: HiOutlineClock, label: "Study Hours Today", value: `${data.stats.studyHoursToday}h`, color: "#6366f1", delay: 0.05 },
    { icon: HiOutlineCheckCircle, label: "Tasks Completed", value: data.stats.completedTasks, sub: `${data.stats.completionRate}%`, color: "#10b981", delay: 0.1 },
    { icon: HiOutlineFire, label: "Current Streak", value: `${data.stats.streak}d`, color: "#f59e0b", delay: 0.15 },
    { icon: HiOutlineChartBarSquare, label: "Notes Created", value: data.stats.totalNotes, color: "#8b5cf6", delay: 0.2 },
  ] : [];

  const quickLinks = [
    { to: "/schedule", icon: HiOutlineCalendarDays, label: "Add Schedule", color: "#6366f1" },
    { to: "/tasks", icon: HiOutlineClipboardDocumentList, label: "Add Task", color: "#10b981" },
    { to: "/notes", icon: HiOutlineDocumentText, label: "New Note", color: "#06b6d4" },
    { to: "/ai-advisor", icon: HiOutlineSparkles, label: "AI Advisor", color: "#8b5cf6" },
  ];

  return (
    <div className="space-y-6 pb-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-2xl md:text-3xl" style={{ color: "var(--text-primary)" }}>
          {greeting}, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickLinks.map(({ to, icon: Icon, label, color }) => (
          <Link key={to} to={to} className="glass-card p-4 flex items-center gap-3 hover:-translate-y-0.5 transition-transform duration-200">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: color + "15" }}>
              <Icon className="w-4 h-4" style={{ color }} />
            </div>
            <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{label}</span>
          </Link>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="glass-card p-5 h-28 skeleton" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>Weekly Study Hours</h2>
            <Link to="/analytics" className="text-xs flex items-center gap-1" style={{ color: "#6366f1" }}>View all <HiOutlineArrowRight className="w-3 h-3" /></Link>
          </div>
          {loading ? <div className="h-48 skeleton" /> : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data?.weeklyData || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h2 className="font-display font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>Subject Breakdown</h2>
          {loading ? <div className="h-48 skeleton" /> : data?.subjectData?.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={data.subjectData} dataKey="hours" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={35}>
                    {data.subjectData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}h`, "Hours"]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-2">
                {data.subjectData.slice(0, 4).map((s, i) => (
                  <div key={s.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5" style={{ color: "var(--text-secondary)" }}>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />{s.name}
                    </span>
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{s.hours}h</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <HiOutlineChartBarSquare className="w-10 h-10 mb-2" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>Complete sessions to see breakdown</p>
            </div>
          )}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>Today's Schedule</h2>
            <Link to="/schedule" className="text-xs flex items-center gap-1" style={{ color: "#6366f1" }}>Manage <HiOutlineArrowRight className="w-3 h-3" /></Link>
          </div>
          {loading ? <div className="h-40 skeleton" /> : data?.todaySchedules?.length > 0 ? (
            <div className="space-y-2">
              {data.todaySchedules.map((s) => (
                <div key={s._id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--bg-elevated)" }}>
                  <div className="w-1 h-10 rounded-full" style={{ background: s.color || "#6366f1" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>{s.title}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.startTime} – {s.endTime}</p>
                  </div>
                  <span className={cn("text-2xs px-2 py-0.5 rounded-full font-medium",
                    s.status === "completed" ? "bg-emerald-500/10 text-emerald-500" :
                    s.status === "in-progress" ? "bg-brand-500/10 text-brand-500" : "bg-slate-500/10 text-slate-500")}>
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <HiOutlineCalendarDays className="w-10 h-10 mb-2" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>No sessions today</p>
              <Link to="/schedule" className="btn-primary text-xs px-4 py-2">Add Session</Link>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>Upcoming Tasks</h2>
            <Link to="/tasks" className="text-xs flex items-center gap-1" style={{ color: "#6366f1" }}>View all <HiOutlineArrowRight className="w-3 h-3" /></Link>
          </div>
          {loading ? <div className="h-40 skeleton" /> : data?.upcomingTasks?.length > 0 ? (
            <div className="space-y-2">
              {data.upcomingTasks.map((t) => {
                const isOverdue = t.dueDate && new Date(t.dueDate) < new Date();
                const pc = { urgent: "#ef4444", high: "#f59e0b", medium: "#6366f1", low: "#10b981" };
                return (
                  <div key={t._id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--bg-elevated)" }}>
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: pc[t.priority] }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>{t.title}</p>
                      {t.dueDate && (
                        <p className="text-xs flex items-center gap-1" style={{ color: isOverdue ? "#ef4444" : "var(--text-muted)" }}>
                          {isOverdue && <HiOutlineExclamationTriangle className="w-3 h-3" />}
                          Due: {new Date(t.dueDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <span className="text-2xs px-2 py-0.5 rounded-full font-medium" style={{ background: pc[t.priority] + "15", color: pc[t.priority] }}>
                      {t.priority}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <HiOutlineClipboardDocumentList className="w-10 h-10 mb-2" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>No upcoming tasks</p>
              <Link to="/tasks" className="btn-primary text-xs px-4 py-2">Add Task</Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
