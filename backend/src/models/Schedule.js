import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: Number },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  status: { type: String, enum: ["pending", "in-progress", "completed", "cancelled"], default: "pending" },
  color: { type: String, default: "#6366f1" },
  recurrence: { type: String, enum: ["none", "daily", "weekly"], default: "none" },
  notes: { type: String },
}, { timestamps: true });

scheduleSchema.index({ user: 1, date: -1 });

export default mongoose.model("Schedule", scheduleSchema);
