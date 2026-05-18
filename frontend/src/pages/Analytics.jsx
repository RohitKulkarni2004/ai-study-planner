import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";
import { HiOutlineChartBarSquare } from "react-icons/hi2";
import { analyticsService } from "../services/features";
import toast from "react-hot-toast";

const COLORS = ["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b","#ec4899"];
const CustomTooltip = ({ active, payload, label }) => active && payload?.length ? (
  <div className="glass-card px-3 py-2 text-sm">
    <p style={{ color: "var(--text-secondary)" }}>{label}</p>
    <p className="font-bold" style={{ color: "#6366f1" }}>{payload[0].value}{payload[0].name === "hours" ? "h" : ""}</p>
  </div>
) : null;

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getDashboard()
      .then((res) => setData(res.data.data))
      .catch(() => toast.error("Failed to load analytics"))
      .finally(() => setLoading(false));
  }, []);

  const statCards = data ? [
    { label: "Total Study Hours", value: `${data.stats.totalSchedulesToday * 1.5}h`, color: "#6366f1" },
    { label: "Completion Rate", value: `${data.stats.completionRate}%`, color: "#10b981" },
    { label: "Total Tasks", value: data.stats.totalTasks, color: "#8b5cf6" },
    { label: "Notes Created", value: data.stats.totalNotes, color: "#06b6d4" },
  ] : [];

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="font-display font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Analytics</h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>Track your study performance and progress</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <div key={i} className="glass-card h-24 skeleton" />)}</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ label, value, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-card p-5">
              <p className="text-2xl font-display font-bold" style={{ color }}>{value}</p>
              <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{label}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5">
          <h2 className="font-display font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>Weekly Study Hours</h2>
          {loading ? <div className="h-56 skeleton" /> : (
            <ResponsiveContainer width="100%" height={220}>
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

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-5">
          <h2 className="font-display font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>Study Trend</h2>
          {loading ? <div className="h-56 skeleton" /> : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data?.weeklyData || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h2 className="font-display font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>Subject Distribution</h2>
          {loading ? <div className="h-56 skeleton" /> : data?.subjectData?.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={data.subjectData} dataKey="hours" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={45} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {data.subjectData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}h`, "Hours"]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-56 text-center">
              <HiOutlineChartBarSquare className="w-12 h-12 mb-3" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>Complete study sessions to see distribution</p>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-5">
          <h2 className="font-display font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>Task Completion</h2>
          {loading ? <div className="h-56 skeleton" /> : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={[
                  { name: "Completed", value: data?.stats.completedTasks || 0 },
                  { name: "Remaining", value: Math.max(0, (data?.stats.totalTasks || 0) - (data?.stats.completedTasks || 0)) },
                ]} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={45}>
                  <Cell fill="#10b981" />
                  <Cell fill="var(--bg-elevated)" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
