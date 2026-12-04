function requiredId(value) {
  if (value === undefined || value === null || value === '') {
    throw new Error('idPelaporan is required');
  }
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('idPelaporan must be a positive integer');
  }
  return id;
}

function normalizeDate(value, fieldName) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${fieldName} is required`);
  }
  const text = value.trim();
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/;
  const dateTime = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

  if (!dateOnly.test(text) && !dateTime.test(text)) {
    throw new Error(`${fieldName} must be YYYY-MM-DD or a full datetime string`);
  }

  const parsed = new Date(dateOnly.test(text) ? `${text}T00:00:00` : text);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`${fieldName} is not a valid date`);
  }

  return text;
}

function requiredResult(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error('hasilPerbaikan is required');
  }
  return value.trim();
}

module.exports = { requiredId, normalizeDate, requiredResult };
