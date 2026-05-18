import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineXMark, HiOutlineMagnifyingGlass, HiOutlineCheckCircle, HiOutlineExclamationTriangle } from "react-icons/hi2";
import { taskService } from "../services/features";
import { cn } from "../utils/cn";
import toast from "react-hot-toast";

const PRIORITIES = ["low", "medium", "high", "urgent"];
const PRIORITY_COLORS = { urgent: "#ef4444", high: "#f59e0b", medium: "#6366f1", low: "#10b981" };
const STATUS_OPTIONS = ["todo", "in-progress", "completed"];

const Modal = ({ open, onClose, onSave, initial }) => {
  const [form, setForm] = useState(initial || { title: "", description: "", subject: "", priority: "medium", dueDate: "", tags: "", estimatedTime: "" });
  useEffect(() => { if (initial) setForm({ ...initial, tags: (initial.tags || []).join(", "), dueDate: initial.dueDate ? new Date(initial.dueDate).toISOString().split("T")[0] : "" }); else setForm({ title: "", description: "", subject: "", priority: "medium", dueDate: "", tags: "", estimatedTime: "" }); }, [initial, open]);

  const handleSave = () => {
    if (!form.title) return toast.error("Title is required");
    const payload = { ...form, tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [], estimatedTime: form.estimatedTime ? Number(form.estimatedTime) : undefined };
    onSave(payload);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 w-full max-w-md" style={{ boxShadow: "var(--shadow-lg)" }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>{initial ? "Edit Task" : "New Task"}</h2>
          <button onClick={onClose} className="btn-ghost w-8 h-8 p-0"><HiOutlineXMark className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input className="input" placeholder="Task title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className="input resize-none" rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              {PRIORITIES.map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>
            <input className="input" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
          <input className="input" placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <input className="input" type="number" placeholder="Estimated time (minutes)" value={form.estimatedTime} onChange={(e) => setForm({ ...form, estimatedTime: e.target.value })} />
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} className="btn-primary flex-1">Save Task</button>
        </div>
      </motion.div>
    </div>
  );
};

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filterStatus) params.status = filterStatus;
      if (filterPriority) params.priority = filterPriority;
      if (search) params.search = search;
      const res = await taskService.getAll(params);
      setTasks(res.data.data.tasks);
    } catch { toast.error("Failed to load tasks"); }
    finally { setLoading(false); }
  };

  useEffect(() => { const t = setTimeout(fetchTasks, 300); return () => clearTimeout(t); }, [search, filterStatus, filterPriority]);

  const handleSave = async (form) => {
    try {
      if (editing) {
        const res = await taskService.update(editing._id, form);
        setTasks((prev) => prev.map((t) => t._id === editing._id ? res.data.data.task : t));
        toast.success("Task updated!");
      } else {
        const res = await taskService.create(form);
        setTasks((prev) => [res.data.data.task, ...prev]);
        toast.success("Task created!");
      }
      setModalOpen(false); setEditing(null);
    } catch (e) { toast.error(e.response?.data?.message || "Failed to save"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    try { await taskService.delete(id); setTasks((prev) => prev.filter((t) => t._id !== id)); toast.success("Deleted"); }
    catch { toast.error("Failed to delete"); }
  };

  const toggleComplete = async (task) => {
    const newStatus = task.status === "completed" ? "todo" : "completed";
    try {
      const res = await taskService.update(task._id, { status: newStatus });
      setTasks((prev) => prev.map((t) => t._id === task._id ? res.data.data.task : t));
    } catch { toast.error("Failed to update"); }
  };

  const grouped = { todo: [], "in-progress": [], completed: [] };
  tasks.forEach((t) => { if (grouped[t.status]) grouped[t.status].push(t); });

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Tasks</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{tasks.length} total · {grouped.completed.length} completed</p>
        </div>
        <button onClick={() => { setEditing(null); setModalOpen(true); }} className="btn-primary">
          <HiOutlinePlus className="w-4 h-4" /> Add Task
        </button>
      </div>

      <div className="glass-card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-40">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <input className="input pl-9" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input w-36" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="input w-36" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="">All Priority</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="glass-card h-16 skeleton" />)}</div>
      ) : tasks.length === 0 ? (
        <div className="glass-card p-12 flex flex-col items-center text-center">
          <HiOutlineCheckCircle className="w-16 h-16 mb-4" style={{ color: "var(--text-muted)" }} />
          <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--text-primary)" }}>No tasks found</h3>
          <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Create your first task to get started</p>
          <button onClick={() => setModalOpen(true)} className="btn-primary">Add Task</button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([status, items]) => items.length > 0 && (
            <div key={status}>
              <h3 className="text-xs font-semibold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: status === "completed" ? "#10b981" : status === "in-progress" ? "#6366f1" : "#94a3b8" }} />
                {status.replace("-", " ")} ({items.length})
              </h3>
              <div className="space-y-2">
                <AnimatePresence>
                  {items.map((task, i) => {
                    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed";
                    return (
                      <motion.div key={task._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ delay: i * 0.03 }}
                        className={cn("glass-card p-4 flex items-center gap-3", task.status === "completed" && "opacity-60")}>
                        <button onClick={() => toggleComplete(task)}
                          className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors"
                          style={{ borderColor: task.status === "completed" ? "#10b981" : "var(--border)", background: task.status === "completed" ? "#10b981" : "transparent" }}>
                          {task.status === "completed" && <HiOutlineCheckCircle className="w-3.5 h-3.5 text-white" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className={cn("text-sm font-medium truncate", task.status === "completed" && "line-through")} style={{ color: "var(--text-primary)" }}>{task.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            {task.subject && <span className="text-2xs" style={{ color: "var(--text-muted)" }}>{task.subject}</span>}
                            {task.dueDate && (
                              <span className="text-2xs flex items-center gap-0.5" style={{ color: isOverdue ? "#ef4444" : "var(--text-muted)" }}>
                                {isOverdue && <HiOutlineExclamationTriangle className="w-3 h-3" />}
                                {new Date(task.dueDate).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-2xs px-2 py-0.5 rounded-full font-medium hidden sm:block" style={{ background: PRIORITY_COLORS[task.priority] + "15", color: PRIORITY_COLORS[task.priority] }}>
                          {task.priority}
                        </span>
                        <div className="flex gap-1">
                          <button onClick={() => { setEditing(task); setModalOpen(true); }} className="btn-ghost w-7 h-7 p-0"><HiOutlinePencil className="w-3.5 h-3.5" /></button>
                          <button onClick={() => handleDelete(task._id)} className="btn-ghost w-7 h-7 p-0 text-red-500"><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {modalOpen && <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={handleSave} initial={editing} />}
      </AnimatePresence>
    </div>
  );
};

export default Tasks;
