import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineCheck, HiOutlineXMark, HiOutlineCalendarDays } from "react-icons/hi2";
import { scheduleService } from "../services/features";
import { cn } from "../utils/cn";
import toast from "react-hot-toast";

const PRIORITIES = ["low", "medium", "high"];
const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#ef4444"];
const STATUS_COLORS = { pending: "#94a3b8", "in-progress": "#6366f1", completed: "#10b981", cancelled: "#ef4444" };

const today = new Date().toISOString().split("T")[0];

const Modal = ({ open, onClose, onSave, initial }) => {
  const [form, setForm] = useState(initial || { title: "", subject: "", date: today, startTime: "09:00", endTime: "10:00", priority: "medium", color: "#6366f1", description: "" });
  useEffect(() => { if (initial) setForm(initial); else setForm({ title: "", subject: "", date: today, startTime: "09:00", endTime: "10:00", priority: "medium", color: "#6366f1", description: "" }); }, [initial, open]);

  const handleSave = () => {
    if (!form.title || !form.subject || !form.date) return toast.error("Title, subject and date are required");
    onSave(form);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card p-6 w-full max-w-md" style={{ boxShadow: "var(--shadow-lg)" }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>{initial ? "Edit Session" : "New Session"}</h2>
          <button onClick={onClose} className="btn-ghost w-8 h-8 p-0"><HiOutlineXMark className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input className="input" placeholder="Session title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input" placeholder="Subject *" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Start Time</label>
              <input className="input" type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} /></div>
            <div><label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>End Time</label>
              <input className="input" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} /></div>
          </div>
          <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            {PRIORITIES.map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)} Priority</option>)}
          </select>
          <div><label className="text-xs mb-2 block" style={{ color: "var(--text-muted)" }}>Color</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setForm({ ...form, color: c })}
                  className="w-7 h-7 rounded-full transition-transform hover:scale-110"
                  style={{ background: c, outline: form.color === c ? `3px solid ${c}` : "none", outlineOffset: "2px" }} />
              ))}
            </div>
          </div>
          <textarea className="input resize-none" rows={2} placeholder="Notes (optional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} className="btn-primary flex-1">Save Session</button>
        </div>
      </motion.div>
    </div>
  );
};

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedDate, setSelectedDate] = useState(today);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const res = await scheduleService.getAll({ date: selectedDate });
      setSchedules(res.data.data.schedules);
    } catch { toast.error("Failed to load schedules"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchSchedules(); }, [selectedDate]);

  const handleSave = async (form) => {
    try {
      if (editing) {
        const res = await scheduleService.update(editing._id, form);
        setSchedules((prev) => prev.map((s) => s._id === editing._id ? res.data.data.schedule : s));
        toast.success("Session updated!");
      } else {
        const res = await scheduleService.create(form);
        setSchedules((prev) => [...prev, res.data.data.schedule]);
        toast.success("Session created!");
      }
      setModalOpen(false);
      setEditing(null);
    } catch (e) { toast.error(e.response?.data?.message || "Failed to save"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this session?")) return;
    try {
      await scheduleService.delete(id);
      setSchedules((prev) => prev.filter((s) => s._id !== id));
      toast.success("Session deleted");
    } catch { toast.error("Failed to delete"); }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await scheduleService.update(id, { status });
      setSchedules((prev) => prev.map((s) => s._id === id ? res.data.data.schedule : s));
    } catch { toast.error("Failed to update status"); }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Study Schedule</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>Plan and manage your study sessions</p>
        </div>
        <button onClick={() => { setEditing(null); setModalOpen(true); }} className="btn-primary">
          <HiOutlinePlus className="w-4 h-4" /> Add Session
        </button>
      </div>

      <div className="glass-card p-4 flex items-center gap-4">
        <HiOutlineCalendarDays className="w-5 h-5 flex-shrink-0" style={{ color: "#6366f1" }} />
        <input type="date" className="input flex-1 max-w-xs" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {schedules.length} session{schedules.length !== 1 ? "s" : ""}
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="glass-card h-20 skeleton" />)}</div>
      ) : schedules.length === 0 ? (
        <div className="glass-card p-12 flex flex-col items-center text-center">
          <HiOutlineCalendarDays className="w-16 h-16 mb-4" style={{ color: "var(--text-muted)" }} />
          <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--text-primary)" }}>No sessions yet</h3>
          <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Add your first study session for this day</p>
          <button onClick={() => setModalOpen(true)} className="btn-primary">Add Session</button>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {schedules.sort((a, b) => a.startTime.localeCompare(b.startTime)).map((s, i) => (
              <motion.div key={s._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ delay: i * 0.05 }}
                className="glass-card p-4 flex items-center gap-4">
                <div className="w-1.5 h-14 rounded-full flex-shrink-0" style={{ background: s.color || "#6366f1" }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-medium truncate" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                    <span className="badge badge-brand text-2xs">{s.subject}</span>
                  </div>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>{s.startTime} – {s.endTime} · {s.duration} min</p>
                </div>
                <div className="flex items-center gap-2">
                  <select value={s.status} onChange={(e) => handleStatusChange(s._id, e.target.value)}
                    className="text-xs px-2 py-1 rounded-lg border outline-none cursor-pointer"
                    style={{ background: "var(--bg-elevated)", borderColor: "var(--border)", color: STATUS_COLORS[s.status] }}>
                    {["pending", "in-progress", "completed", "cancelled"].map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                  <button onClick={() => { setEditing(s); setModalOpen(true); }} className="btn-ghost w-8 h-8 p-0"><HiOutlinePencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(s._id)} className="btn-ghost w-8 h-8 p-0 text-red-500"><HiOutlineTrash className="w-4 h-4" /></button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {modalOpen && <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={handleSave} initial={editing} />}
      </AnimatePresence>
    </div>
  );
};

export default Schedule;
