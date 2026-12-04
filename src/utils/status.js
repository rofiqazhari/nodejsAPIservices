const STATUS_LABELS = Object.freeze({
  0: 'belum',
  1: 'proses',
  2: 'selesai',
});

function statusToNumber(value) {
  if (value === undefined || value === null || value === '') {
    throw new TypeError('Status is required');
  }

  if (typeof value === 'number') {
    return Object.prototype.hasOwnProperty.call(STATUS_LABELS, value)
      ? value
      : null;
  }

  const normalized = String(value).trim().toLowerCase();
  if (/^[0-2]$/.test(normalized)) return Number(normalized);

  return Object.keys(STATUS_LABELS).find(
    (key) => STATUS_LABELS[key] === normalized,
  ) !== undefined
    ? Number(Object.keys(STATUS_LABELS).find(
        (key) => STATUS_LABELS[key] === normalized,
      ))
    : null;
}

function statusToLabel(value) {
  const numeric = Number(value);
  return Object.prototype.hasOwnProperty.call(STATUS_LABELS, numeric)
    ? STATUS_LABELS[numeric]
    : String(value);
}

module.exports = { statusToNumber, statusToLabel };
