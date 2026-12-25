import { Server } from 'socket.io';
import { env } from './config/env.js';
import { verifyToken } from './middleware/auth.js';

let io;

export function initSocket(server) {
  io = new Server(server, { cors: { origin: env.clientUrl } });

  io.use((socket, next) => {
    try {
      const { id, exp } = verifyToken(socket.handshake.auth?.token);
      socket.data = { userId: id, exp };
      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.data.userId}`);
    const timer = setTimeout(() => socket.disconnect(true), socket.data.exp * 1000 - Date.now());
    socket.on('disconnect', () => clearTimeout(timer));
  });
}

export const emitToUser = (userId, event, data) => io?.to(`user:${userId}`).emit(event, data);