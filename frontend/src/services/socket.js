import { io } from 'socket.io-client';

export const createSocket = () =>
  io(import.meta.env.VITE_SOCKET_URL, {
    auth: (cb) => cb({ token: localStorage.getItem('token') }),
  });