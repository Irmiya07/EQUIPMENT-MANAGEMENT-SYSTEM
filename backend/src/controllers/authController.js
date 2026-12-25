import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { HttpError } from '../middleware/error.js';

const publicUser = (u) => ({ id: u._id, username: u.username, email: u.email });
const sign = (u) => jwt.sign({ id: u._id.toString() }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export async function register(req, res) {
  const { username, email, password } = req.body ?? {};
  if (![username, email, password].every((v) => typeof v === 'string' && v.trim()))
    throw new HttpError(400, 'All fields are required');
  if (password.length < 8 || Buffer.byteLength(password) > 72)
    throw new HttpError(400, 'Password must be 8 to 72 characters');

  const user = await User.create({ username, email, password: await bcrypt.hash(password, 12) });
  res.status(201).json({ success: true, data: { token: sign(user), user: publicUser(user) } });
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string')
    throw new HttpError(400, 'Email and password are required');

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new HttpError(401, 'Invalid email or password');

  res.json({ success: true, data: { token: sign(user), user: publicUser(user) } });
}

export async function me(req, res) {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(401, 'User not found');
  res.json({ success: true, data: publicUser(user) });
}