export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid request data.', details: err.message });
  }
  if (err.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Request body contains invalid JSON.' });
  console.error(err);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
}
