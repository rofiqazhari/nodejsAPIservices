class HttpError extends Error {
  constructor(statusCode, message, data) {
    super(message);
    this.statusCode = statusCode;
    if (data !== undefined) this.data = data;
  }
}

module.exports = { HttpError };
