import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineXMark, HiOutlineMagnifyingGlass, HiOutlineDocumentText, HiOutlineStar } from "react-icons/hi2";
import { noteService } from "../services/features";
import toast from "react-hot-toast";

const COLORS = ["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b","#ec4899"];

const Modal = ({ open, onClose, onSave, initial }) => {
  const [form, setForm] = useState(initial || { title: "", content: "", subject: "", tags: "", color: "#6366f1" });
  useEffect(() => { if (initial) setForm({ ...initial, tags: (initial.tags || []).join(", ") }); else setForm({ title: "", content: "", subject: "", tags: "", color: "#6366f1" }); }, [initial, open]);

  const handleSave = () => {
    if (!form.title) return toast.error("Title is required");
    onSave({ ...form, tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [] });
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 w-full max-w-lg" style={{ boxShadow: "var(--shadow-lg)" }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>{initial ? "Edit Note" : "New Note"}</h2>
          <button onClick={onClose} className="btn-ghost w-8 h-8 p-0"><HiOutlineXMark className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input className="input" placeholder="Note title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          <textarea className="input resize-none" rows={6} placeholder="Write your notes here..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          <input className="input" placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <div><label className="text-xs mb-2 block" style={{ color: "var(--text-muted)" }}>Color</label>
            <div className="flex gap-2">{COLORS.map((c) => (
              <button key={c} onClick={() => setForm({ ...form, color: c })} className="w-7 h-7 rounded-full transition-transform hover:scale-110"
                style={{ background: c, outline: form.color === c ? `3px solid ${c}` : "none", outlineOffset: "2px" }} />
            ))}</div>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} className="btn-primary flex-1">Save Note</button>
        </div>
      </motion.div>
    </div>
  );
};

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    try { setLoading(true); const res = await noteService.getAll(search ? { search } : {}); setNotes(res.data.data.notes); }
    catch { toast.error("Failed to load notes"); }
    finally { setLoading(false); }
  };

  useEffect(() => { const t = setTimeout(fetchNotes, 300); return () => clearTimeout(t); }, [search]);

  const handleSave = async (form) => {
    try {
      if (editing) { const res = await noteService.update(editing._id, form); setNotes((p) => p.map((n) => n._id === editing._id ? res.data.data.note : n)); toast.success("Note updated!"); }
      else { const res = await noteService.create(form); setNotes((p) => [res.data.data.note, ...p]); toast.success("Note created!"); }
      setModalOpen(false); setEditing(null);
    } catch (e) { toast.error(e.response?.data?.message || "Failed to save"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this note?")) return;
    try { await noteService.delete(id); setNotes((p) => p.filter((n) => n._id !== id)); toast.success("Deleted"); }
    catch { toast.error("Failed to delete"); }
  };

  const handlePin = async (id) => {
    try { const res = await noteService.togglePin(id); setNotes((p) => p.map((n) => n._id === id ? res.data.data.note : n)); }
    catch { toast.error("Failed to update"); }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Notes</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{notes.length} notes saved</p>
        </div>
        <button onClick={() => { setEditing(null); setModalOpen(true); }} className="btn-primary">
          <HiOutlinePlus className="w-4 h-4" /> New Note
        </button>
      </div>

      <div className="glass-card p-4">
        <div className="relative">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <input className="input pl-9" placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="glass-card h-40 skeleton" />)}
        </div>
      ) : notes.length === 0 ? (
        <div className="glass-card p-12 flex flex-col items-center text-center">
          <HiOutlineDocumentText className="w-16 h-16 mb-4" style={{ color: "var(--text-muted)" }} />
          <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--text-primary)" }}>No notes yet</h3>
          <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Start capturing your ideas and study notes</p>
          <button onClick={() => setModalOpen(true)} className="btn-primary">Create Note</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {notes.map((note, i) => (
              <motion.div key={note._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04 }}
                className="glass-card p-5 flex flex-col group cursor-pointer hover:-translate-y-1 transition-transform duration-200"
                style={{ borderLeft: `4px solid ${note.color || "#6366f1"}` }}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-semibold text-base truncate flex-1" style={{ color: "var(--text-primary)" }}>{note.title}</h3>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                    <button onClick={() => handlePin(note._id)} className={`btn-ghost w-7 h-7 p-0 ${note.isPinned ? "text-yellow-400" : ""}`}><HiOutlineStar className="w-3.5 h-3.5" /></button>
                    <button onClick={() => { setEditing(note); setModalOpen(true); }} className="btn-ghost w-7 h-7 p-0"><HiOutlinePencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => handleDelete(note._id)} className="btn-ghost w-7 h-7 p-0 text-red-500"><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                {note.subject && <span className="text-2xs mb-2 font-medium" style={{ color: note.color || "#6366f1" }}>{note.subject}</span>}
                <p className="text-sm flex-1 line-clamp-3" style={{ color: "var(--text-secondary)" }}>{note.content || "No content"}</p>
                {note.tags?.length > 0 && (
                  <div className="flex gap-1 flex-wrap mt-3">
                    {note.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-2xs px-2 py-0.5 rounded-full" style={{ background: "var(--bg-elevated)", color: "var(--text-muted)" }}>#{tag}</span>
                    ))}
                  </div>
                )}
                <p className="text-2xs mt-2" style={{ color: "var(--text-muted)" }}>{new Date(note.updatedAt).toLocaleDateString()}</p>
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

export default Notes;
