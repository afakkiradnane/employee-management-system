function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === '23505') {
    return res.status(409).json({ error: 'An employee with this email already exists.' });
  }

  if (error.code === '23514' || error.code === '22P02') {
    return res.status(400).json({ error: 'Invalid data supplied.' });
  }

  res.status(500).json({ error: 'Internal server error.' });
}

module.exports = { notFoundHandler, errorHandler };
