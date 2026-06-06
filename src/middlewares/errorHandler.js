function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.status || 500;
  const payload = {
    message: err.message || 'Error interno del servidor',
  };

  if (err.details) {
    payload.errors = err.details;
  }

  res.status(status).json(payload);
}

module.exports = errorHandler;
