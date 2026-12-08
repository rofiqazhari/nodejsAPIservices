const { statusToNumber, statusToLabel } = require('../utils/status');
const { HttpError } = require('../utils/errors');
const { requiredId, normalizeDate, requiredResult } = require('../utils/validation');

class TaskService {
  constructor(repository) {
    this.repository = repository;
  }

  async list(tgl1, tgl2, status) {
    const startText = normalizeDate(tgl1, 'tgl1');
    const endText = normalizeDate(tgl2, 'tgl2');
    const statusNumber = statusToNumber(status);
    if (statusNumber === null) {
      throw new HttpError(400, 'status must be 0, 1, 2 or belum, proses, selesai');
    }

    const start = /^\d{4}-\d{2}-\d{2}$/.test(startText)
      ? `${startText} 00:00:00`
      : startText;
    const end = /^\d{4}-\d{2}-\d{2}$/.test(endText)
      ? `${endText} 23:59:59`
      : endText;

    const rows = await this.repository.listByDateAndStatus(start, end, statusNumber);
    if (!rows || rows.length === 0) throw new HttpError(404, 'Daftar tugas tidak ditemukan');
    return rows.map((row) => ({ ...row, status: statusToLabel(row.status) }));
  }

  async detail(idValue) {
    const id = requiredId(idValue);
    const task = await this.repository.findById(id);
    if (!task) throw new HttpError(404, 'Detail tugas tidak ditemukan');
    return { ...task, status: statusToLabel(task.status) };
  }

  async updateStatusProses(idValue, estimateValue) {
    const id = requiredId(idValue);
    if (typeof estimateValue !== 'string' || estimateValue.trim() === '') {
      throw new HttpError(422, 'Gagal update, silakan lengkapi isian estimasi waktu proses');
    }
    const affectedRows = await this.repository.updateStatus(id, 1, estimateValue.trim());
    if (!affectedRows) throw new HttpError(404, 'Task not found');
    const task = await this.repository.findById(id);
    return task ? { ...task, status: statusToLabel(task.status) } : { idPelaporan: id, status: 'proses' };
  }

  async updateResult(idValue, resultValue, costValue) {
    const id = requiredId(idValue);
    const result = requiredResult(resultValue);
    const currentTask = await this.repository.findById(id);
    if (!currentTask) throw new HttpError(404, 'Task not found');

    if (costValue !== undefined && costValue !== null && costValue !== '') {
      const cost = Number(costValue);
      const limit = Number(currentTask.batasBiaya);
      if (!Number.isFinite(limit) || limit < 0) {
        throw new HttpError(422, 'Gagal update hasil perbaikan, batas biaya aset tidak valid');
      }
      if (!Number.isFinite(cost) || cost < 0 || cost > limit) {
        throw new HttpError(
          422,
          `Gagal update hasil perbaikan, biaya melebihi batas (batas biaya: ${limit})`,
        );
      }
    }
    const affectedRows = await this.repository.updateResult(id, result, costValue);
    if (!affectedRows) throw new HttpError(404, 'Task not found');
    const task = await this.repository.findById(id);
    return {
      idPelaporan: id,
      hasilPerbaikan: result,
      status: task ? statusToLabel(task.status) : undefined,
    };
  }

  async updateStatusSelesai(idValue) {
    const id = requiredId(idValue);
    const currentTask = await this.repository.findById(id);
    if (!currentTask) throw new HttpError(404, 'Task not found');
    if (Number(currentTask.status) !== 1 && currentTask.status !== 'proses') {
      throw new HttpError(422, 'Gagal update status selesai, jika status task belum proses');
    }
    const affectedRows = await this.repository.complete(id);
    if (!affectedRows) throw new HttpError(404, 'Task not found');
    const task = await this.repository.findById(id);
    return task ? { ...task, status: statusToLabel(task.status) } : { idPelaporan: id, status: 'selesai' };
  }
}

module.exports = TaskService;
