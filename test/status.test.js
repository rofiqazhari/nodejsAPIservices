const test = require('node:test');
const assert = require('node:assert/strict');
const { statusToNumber, statusToLabel } = require('../src/utils/status');
const TaskService = require('../src/services/taskService');

test('maps numeric and string statuses in both directions', () => {
  assert.equal(statusToNumber(0), 0);
  assert.equal(statusToNumber('1'), 1);
  assert.equal(statusToNumber('SELESAI'), 2);
  assert.equal(statusToNumber('unknown'), null);
  assert.equal(statusToLabel(0), 'belum');
  assert.equal(statusToLabel(1), 'proses');
  assert.equal(statusToLabel(2), 'selesai');
});

test('validates task IDs and date ranges', async () => {
  const service = new TaskService({
    listByDateAndStatus: async (start, end, status) => {
      assert.equal(start, '2026-01-01 00:00:00');
      assert.equal(end, '2026-01-31 23:59:59');
      assert.equal(status, 1);
      return [{ idPelaporan: 7, status: 1 }];
    },
  });

  const result = await service.list('2026-01-01', '2026-01-31', 'proses');
  assert.deepEqual(result, [{ idPelaporan: 7, status: 'proses' }]);
  await assert.rejects(() => service.detail('abc'), /positive integer/);
});

test('uses 404 for empty task lists and 422 for update business rules', async () => {
  const service = new TaskService({
    listByDateAndStatus: async () => [],
    updateStatus: async () => 1,
    findById: async () => null,
  });

  await assert.rejects(
    () => service.list('2026-01-01', '2026-01-31', 'proses'),
    (error) => error.statusCode === 404
      && error.message === 'Daftar tugas tidak ditemukan',
  );
  await assert.rejects(
    () => service.updateStatusProses(7),
    (error) => error.statusCode === 422,
  );
});
