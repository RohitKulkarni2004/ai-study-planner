import api from "./api.js";

// ─── Schedule Service ─────────────────────────────────────────────────────────
export const scheduleService = {
  getAll: (params) => api.get("/schedules", { params }),
  create: (data) => api.post("/schedules", data),
  update: (id, data) => api.put(`/schedules/${id}`, data),
  delete: (id) => api.delete(`/schedules/${id}`),
  getWeeklyStats: () => api.get("/schedules/stats/weekly"),
};

// ─── Task Service ─────────────────────────────────────────────────────────────
export const taskService = {
  getAll: (params) => api.get("/tasks", { params }),
  create: (data) => api.post("/tasks", data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
  getStats: () => api.get("/tasks/stats"),
};

// ─── Note Service ─────────────────────────────────────────────────────────────
export const noteService = {
  getAll: (params) => api.get("/notes", { params }),
  create: (data) => api.post("/notes", data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
  togglePin: (id) => api.patch(`/notes/${id}/pin`),
};

// ─── Analytics Service ────────────────────────────────────────────────────────
export const analyticsService = {
  getDashboard: () => api.get("/analytics/dashboard"),
};
