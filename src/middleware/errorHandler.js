const { HttpError } = require('../utils/errors');

function notFoundHandler(req, res) {
  res.status(404).json({
    code: 404,
    status: 'error',
    message: 'Route not found',
  });
}

function errorHandler(error, req, res, next) {
  void next;
  const statusCode = error instanceof HttpError
    ? error.statusCode
    : error.name === 'TypeError' || error instanceof SyntaxError
      ? 400
      : 500;

  let message = error.message || 'Internal server error';
  if (statusCode === 400 && !error.message) message = 'Invalid request';

  const validationError = statusCode === 400
    || error.message === 'idPelaporan is required'
    || error.message?.startsWith('idPelaporan')
    || error.message?.startsWith('tgl')
    || error.message?.startsWith('Status')
    || error.message?.startsWith('hasilPerbaikan');

  if (statusCode === 500) message = 'Internal server error';

  // Log error details untuk debugging
  console.error(`[${new Date().toISOString()}] Error:`, {
    statusCode,
    message,
    errorName: error.name,
    errorMessage: error.message,
    stack: error.stack,
  });

  res.status(validationError ? 400 : statusCode).json({
    code: validationError ? 400 : statusCode,
    status: 'error',
    message: message,
    ...(process.env.NODE_ENV === 'development' && { 
      debug: {
        errorName: error.name,
        errorMessage: error.message,
        stack: error.stack,
      }
    }),
  });
}

module.exports = { notFoundHandler, errorHandler };
