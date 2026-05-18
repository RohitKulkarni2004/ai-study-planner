import Schedule from "../models/Schedule.js";
import { sendSuccess, sendError, sendCreated } from "../utils/apiResponse.js";

export const getSchedules = async (req, res, next) => {
  try {
    const { date, status, subject } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (subject) filter.subject = new RegExp(subject, "i");
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }
    const schedules = await Schedule.find(filter).sort({ date: 1, startTime: 1 });
    return sendSuccess(res, { schedules }, "Schedules fetched.");
  } catch (error) { next(error); }
};

export const createSchedule = async (req, res, next) => {
  try {
    const { title, subject, description, date, startTime, endTime, priority, color, notes, recurrence } = req.body;
    if (!title || !subject || !date || !startTime || !endTime) {
      return sendError(res, "Title, subject, date, startTime and endTime are required.", 400);
    }
    const start = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);
    const duration = Math.round((end - start) / 60000);
    const schedule = await Schedule.create({
      user: req.user._id, title, subject, description, date, startTime, endTime,
      duration, priority, color, notes, recurrence,
    });
    return sendCreated(res, { schedule }, "Schedule created!");
  } catch (error) { next(error); }
};

export const updateSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!schedule) return sendError(res, "Schedule not found.", 404);
    return sendSuccess(res, { schedule }, "Schedule updated.");
  } catch (error) { next(error); }
};

export const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!schedule) return sendError(res, "Schedule not found.", 404);
    return sendSuccess(res, {}, "Schedule deleted.");
  } catch (error) { next(error); }
};

export const getWeeklyStats = async (req, res, next) => {
  try {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 6);
    weekStart.setHours(0, 0, 0, 0);

    const schedules = await Schedule.find({
      user: req.user._id,
      date: { $gte: weekStart, $lte: today },
      status: "completed",
    });

    const dailyHours = Array(7).fill(0);
    schedules.forEach((s) => {
      const day = new Date(s.date).getDay();
      dailyHours[day] += (s.duration || 0) / 60;
    });

    const totalHours = dailyHours.reduce((a, b) => a + b, 0);
    return sendSuccess(res, { dailyHours, totalHours }, "Weekly stats fetched.");
  } catch (error) { next(error); }
};
