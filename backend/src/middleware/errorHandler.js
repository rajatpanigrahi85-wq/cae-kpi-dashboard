const errorHandler = (error, req, res, next) => {
  console.error('Error:', error);

  if (error.message === 'Unauthorized') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (error.message === 'Forbidden') {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (error.status) {
    return res.status(error.status).json({ error: error.message });
  }

  res.status(500).json({ error: 'Internal server error' });
};

module.exports = { errorHandler };
