import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const verifyToken = (token) => jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });

export function protect(req, res, next) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    req.userId = verifyToken(token).id;
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Not authorized' });
  }
}