import Note from "../models/Note.js";
import { sendSuccess, sendError, sendCreated } from "../utils/apiResponse.js";

export const getNotes = async (req, res, next) => {
  try {
    const { subject, search } = req.query;
    const filter = { user: req.user._id };
    if (subject) filter.subject = new RegExp(subject, "i");
    if (search) filter.$or = [
      { title: new RegExp(search, "i") },
      { content: new RegExp(search, "i") },
    ];
    const notes = await Note.find(filter).sort({ isPinned: -1, updatedAt: -1 });
    return sendSuccess(res, { notes }, "Notes fetched.");
  } catch (error) { next(error); }
};

export const createNote = async (req, res, next) => {
  try {
    const { title, content, subject, tags, color } = req.body;
    if (!title) return sendError(res, "Title is required.", 400);
    const note = await Note.create({ user: req.user._id, title, content, subject, tags, color });
    return sendCreated(res, { note }, "Note created!");
  } catch (error) { next(error); }
};

export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true }
    );
    if (!note) return sendError(res, "Note not found.", 404);
    return sendSuccess(res, { note }, "Note updated.");
  } catch (error) { next(error); }
};

export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!note) return sendError(res, "Note not found.", 404);
    return sendSuccess(res, {}, "Note deleted.");
  } catch (error) { next(error); }
};

export const togglePin = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return sendError(res, "Note not found.", 404);
    note.isPinned = !note.isPinned;
    await note.save();
    return sendSuccess(res, { note }, `Note ${note.isPinned ? "pinned" : "unpinned"}.`);
  } catch (error) { next(error); }
};
