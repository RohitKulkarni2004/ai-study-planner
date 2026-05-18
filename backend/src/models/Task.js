import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  subject: { type: String, trim: true },
  priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
  status: { type: String, enum: ["todo", "in-progress", "completed"], default: "todo" },
  dueDate: { type: Date },
  completedAt: { type: Date },
  tags: [{ type: String, trim: true }],
  estimatedTime: { type: Number },
}, { timestamps: true });

taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, dueDate: 1 });

export default mongoose.model("Task", taskSchema);
