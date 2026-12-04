const { HttpError } = require('../utils/errors');

function notFoundHandler(req, res) {
  res.status(404).json({
    response_status: 'error',
    status: 'error',
    response_message: 'Route not found',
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

  res.status(validationError ? 400 : statusCode).json({
    response_status: 'error',
    status: 'error',
    response_message: message,
    message,
  });
}

module.exports = { notFoundHandler, errorHandler };
