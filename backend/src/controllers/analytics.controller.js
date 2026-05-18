import Schedule from "../models/Schedule.js";
import Task from "../models/Task.js";
import Note from "../models/Note.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 6);
    weekStart.setHours(0, 0, 0, 0);

    const [
      todaySchedules, completedToday, totalTasks, completedTasks,
      weekSchedules, totalNotes, upcomingTasks,
    ] = await Promise.all([
      Schedule.find({ user: userId, date: { $gte: today, $lte: todayEnd } }),
      Schedule.countDocuments({ user: userId, date: { $gte: today, $lte: todayEnd }, status: "completed" }),
      Task.countDocuments({ user: userId }),
      Task.countDocuments({ user: userId, status: "completed" }),
      Schedule.find({ user: userId, date: { $gte: weekStart }, status: "completed" }),
      Note.countDocuments({ user: userId }),
      Task.find({ user: userId, status: { $ne: "completed" }, dueDate: { $gte: today } })
        .sort({ dueDate: 1 }).limit(5),
    ]);

    const studyHoursToday = todaySchedules
      .filter((s) => s.status === "completed")
      .reduce((acc, s) => acc + (s.duration || 0) / 60, 0);

    const weeklyHours = Array(7).fill(0);
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    weekSchedules.forEach((s) => {
      const dayIdx = new Date(s.date).getDay();
      weeklyHours[dayIdx] += (s.duration || 0) / 60;
    });

    const weeklyData = days.map((day, i) => ({
      day,
      hours: Math.round(weeklyHours[i] * 10) / 10,
    }));

    const subjectMap = {};
    weekSchedules.forEach((s) => {
      subjectMap[s.subject] = (subjectMap[s.subject] || 0) + (s.duration || 0) / 60;
    });
    const subjectData = Object.entries(subjectMap).map(([name, hours]) => ({
      name, hours: Math.round(hours * 10) / 10,
    }));

    return sendSuccess(res, {
      stats: {
        studyHoursToday: Math.round(studyHoursToday * 10) / 10,
        completedToday,
        totalSchedulesToday: todaySchedules.length,
        totalTasks,
        completedTasks,
        completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
        totalNotes,
        streak: req.user.streak?.current || 0,
      },
      weeklyData,
      subjectData,
      upcomingTasks,
      todaySchedules,
    }, "Dashboard stats fetched.");
  } catch (error) { next(error); }
};
