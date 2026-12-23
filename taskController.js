import mongoose from 'mongoose';
import Task from '../models/Task.js';

const allowed = ['title', 'description', 'isCompleted', 'dueDate'];
function validateTask(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'A JSON object is required.';
  if (Object.keys(body).some(key => !allowed.includes(key))) return 'Only title, description, isCompleted, and dueDate are accepted.';
  if (!partial && (typeof body.title !== 'string' || !body.title.trim())) return 'A non-empty title is required.';
  if ('title' in body && (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 100)) return 'Title must contain 1–100 characters.';
  if ('description' in body && (typeof body.description !== 'string' || body.description.length > 2000)) return 'Description must be 2,000 characters or fewer.';
  if ('isCompleted' in body && typeof body.isCompleted !== 'boolean') return 'isCompleted must be a Boolean.';
  if ('dueDate' in body && body.dueDate !== null && (Number.isNaN(Date.parse(body.dueDate)) || typeof body.dueDate !== 'string')) return 'dueDate must be a valid date string or null.';
  return null;
}
function validId(id) { return mongoose.isValidObjectId(id); }

export async function listTasks(req, res, next) {
  try {
    const filter = { user: req.user._id };
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) return res.status(400).json({ message: 'completed must be true or false.' });
      filter.isCompleted = req.query.completed === 'true';
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) { next(err); }
}
export async function createTask(req, res, next) {
  try {
    const error = validateTask(req.body); if (error) return res.status(400).json({ message: error });
    const task = await Task.create({ ...req.body, title: req.body.title.trim(), user: req.user._id });
    res.status(201).json({ task });
  } catch (err) { next(err); }
}
export async function getTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ task });
  } catch (err) { next(err); }
}
export async function updateTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const error = validateTask(req.body, true); if (error) return res.status(400).json({ message: error });
    if (!Object.keys(req.body || {}).length) return res.status(400).json({ message: 'Provide at least one field to update.' });
    const update = { ...req.body }; if (typeof update.title === 'string') update.title = update.title.trim();
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, update, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ task });
  } catch (err) { next(err); }
}
export async function deleteTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.status(200).json({ message: 'Task deleted successfully.', id: task._id });
  } catch (err) { next(err); }
}
