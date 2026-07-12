const { verifyToken } = require('./auth');

/**
 * JWT authentication middleware.
 * Extracts token from Authorization: Bearer <token> header.
 * Attaches decoded user to req.user.
 */
function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired, please login again' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
}

/**
 * Global error handler middleware.
 * Catches unhandled errors and returns a safe JSON response.
 */
function errorHandler(err, req, res, _next) {
  console.error('[MealMind Error]', err.message, err.stack);

  // Zod validation errors
  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  // MySQL errors
  if (err.code && err.code.startsWith('ER_')) {
    return res.status(500).json({ error: 'Database error occurred' });
  }

  const status = err.statusCode || err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
  });
}

module.exports = { requireAuth, errorHandler };
