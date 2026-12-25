import mongoose from 'mongoose';
import Equipment, { STATUSES } from '../models/Equipment.js';
import { HttpError } from '../middleware/error.js';
import { emitToUser } from '../socket.js';

const owned = (req) => ({ _id: req.params.id, createdBy: req.userId });
const found = (doc) => {
  if (!doc) throw new HttpError(404, 'Equipment not found');
  return doc;
};
const pick = (body = {}) => {
  const out = {};
  for (const key of ['name', 'type', 'status', 'description'])
    if (typeof body[key] === 'string') out[key] = body[key].trim();
  return out;
};

export async function list(req, res) {
  const { search, type, status } = req.query;
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 8, 1), 50);
  const mine = { createdBy: req.userId };
  const filter = { ...mine };
  if (typeof search === 'string' && search)
    filter.name = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (typeof type === 'string' && type) filter.type = type;
  if (STATUSES.includes(status)) filter.status = status;

  const [items, total, counts, types] = await Promise.all([
    Equipment.find(filter).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit),
    Equipment.countDocuments(filter),
    Equipment.aggregate([
      { $match: { createdBy: new mongoose.Types.ObjectId(req.userId) } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Equipment.distinct('type', mine),
  ]);

  const stats = Object.fromEntries(STATUSES.map((s) => [s, counts.find((c) => c._id === s)?.count || 0]));
  stats.total = counts.reduce((sum, c) => sum + c.count, 0);

  res.json({ success: true, data: { items, total, page, pages: Math.max(Math.ceil(total / limit), 1), stats, types } });
}

export async function getOne(req, res) {
  res.json({ success: true, data: found(await Equipment.findOne(owned(req))) });
}

export async function create(req, res) {
  const item = await Equipment.create({ ...pick(req.body), createdBy: req.userId });
  emitToUser(req.userId, 'equipment:created', item);
  res.status(201).json({ success: true, data: item });
}

async function applyUpdate(req, res, changes, event) {
  const item = found(await Equipment.findOneAndUpdate(owned(req), changes, { new: true, runValidators: true }));
  emitToUser(req.userId, event, item);
  res.json({ success: true, data: item });
}

export async function update(req, res) {
  const changes = pick(req.body);
  if (!changes.name || !changes.type) throw new HttpError(400, 'Name and type are required');
  await applyUpdate(req, res, changes, 'equipment:updated');
}

export async function changeStatus(req, res) {
  const { status } = req.body ?? {};
  if (!STATUSES.includes(status)) throw new HttpError(400, 'Invalid status');
  await applyUpdate(req, res, { status }, 'equipment:statusChanged');
}

export async function remove(req, res) {
  const item = found(await Equipment.findOneAndDelete(owned(req)));
  emitToUser(req.userId, 'equipment:deleted', item);
  res.json({ success: true, data: item });
}