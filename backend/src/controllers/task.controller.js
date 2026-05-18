import Task from "../models/Task.js";
import { sendSuccess, sendError, sendCreated } from "../utils/apiResponse.js";

export const getTasks = async (req, res, next) => {
  try {
    const { status, priority, subject, search } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (subject) filter.subject = new RegExp(subject, "i");
    if (search) filter.title = new RegExp(search, "i");
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    return sendSuccess(res, { tasks }, "Tasks fetched.");
  } catch (error) { next(error); }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, subject, priority, dueDate, tags, estimatedTime } = req.body;
    if (!title) return sendError(res, "Title is required.", 400);
    const task = await Task.create({
      user: req.user._id, title, description, subject, priority, dueDate, tags, estimatedTime,
    });
    return sendCreated(res, { task }, "Task created!");
  } catch (error) { next(error); }
};

export const updateTask = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (updateData.status === "completed" && !updateData.completedAt) {
      updateData.completedAt = new Date();
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    if (!task) return sendError(res, "Task not found.", 404);
    return sendSuccess(res, { task }, "Task updated.");
  } catch (error) { next(error); }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return sendError(res, "Task not found.", 404);
    return sendSuccess(res, {}, "Task deleted.");
  } catch (error) { next(error); }
};

export const getTaskStats = async (req, res, next) => {
  try {
    const [total, completed, inProgress, overdue] = await Promise.all([
      Task.countDocuments({ user: req.user._id }),
      Task.countDocuments({ user: req.user._id, status: "completed" }),
      Task.countDocuments({ user: req.user._id, status: "in-progress" }),
      Task.countDocuments({ user: req.user._id, status: { $ne: "completed" }, dueDate: { $lt: new Date() } }),
    ]);
    return sendSuccess(res, { total, completed, inProgress, overdue, todo: total - completed - inProgress }, "Task stats.");
  } catch (error) { next(error); }
};
