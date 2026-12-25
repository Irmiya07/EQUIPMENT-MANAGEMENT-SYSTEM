export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (err.code === 11000) [status, message] = [409, 'Email already registered'];
  if (status === 500) {
    console.error(err);
    message = 'Server error';
  }
  res.status(status).json({ success: false, message });
}