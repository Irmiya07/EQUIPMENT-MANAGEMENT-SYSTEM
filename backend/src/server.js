import http from 'node:http';
import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { initSocket } from './socket.js';

const server = http.createServer(app);
initSocket(server);

try {
  await connectDB();
  server.listen(env.port, () => console.log(`API running on port ${env.port}`));
} catch (err) {
  console.error('Startup failed:', err.message);
  process.exit(1);
}