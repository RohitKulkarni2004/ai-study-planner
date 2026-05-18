import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  content: { type: String, default: "" },
  subject: { type: String, trim: true },
  tags: [{ type: String, trim: true }],
  color: { type: String, default: "#6366f1" },
  isPinned: { type: Boolean, default: false },
}, { timestamps: true });

noteSchema.index({ user: 1, subject: 1 });
noteSchema.index({ user: 1, isPinned: -1, updatedAt: -1 });

export default mongoose.model("Note", noteSchema);
