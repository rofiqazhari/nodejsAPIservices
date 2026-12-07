function successEnvelope(res, statusCode, message, data) {
  return res.status(statusCode).json({
    code: statusCode,
    status: 'success',
    message: message,
    data: data,
  });
}

class TaskController {
  constructor(service) {
    this.service = service;
  }

  list = async (req, res, next) => {
    try {
      const data = await this.service.list(
        req.params.tgl1,
        req.params.tgl2,
        req.params.status,
      );
      return successEnvelope(res, 200, 'Daftar tugas ditemukan', data);
    } catch (error) {
      next(error);
    }
  };

  detail = async (req, res, next) => {
    try {
      const data = await this.service.detail(req.params.id);
      return successEnvelope(res, 200, 'Detail tugas ditemukan', data);
    } catch (error) {
      next(error);
    }
  };

  updateStatusProses = async (req, res, next) => {
    try {
      const id = req.body?.idPelaporan
        ?? req.query?.idPelaporan
        ?? req.params?.idPelaporan
        ?? req.body?.id
        ?? req.query?.id;
      const estimate = req.body?.estimasiProses
        ?? req.body?.estimasi_waktu_proses
        ?? req.body?.estimasi
        ?? req.query?.estimasiProses
        ?? req.query?.estimasi;
      const data = await this.service.updateStatusProses(id, estimate);
      return successEnvelope(res, 201, 'Sukses update status proses', data);
    } catch (error) {
      next(error);
    }
  };

  updateResult = async (req, res, next) => {
    try {
      const id = req.body?.idPelaporan
        ?? req.query?.idPelaporan
        ?? req.params?.idPelaporan
        ?? req.body?.id
        ?? req.query?.id;
      const result = req.body?.hasilPerbaikan ?? req.body?.hasil_perbaikan;
      const cost = req.body?.biayaPerbaikan
        ?? req.body?.biaya_perbaikan
        ?? req.body?.biaya;
      const costLimit = req.body?.batasBiaya
        ?? req.body?.batas_biaya
        ?? req.body?.batas;
      const data = await this.service.updateResult(id, result, cost, costLimit);
      return successEnvelope(res, 201, 'Sukses update hasil perbaikan', data);
    } catch (error) {
      next(error);
    }
  };

  updateStatusSelesai = async (req, res, next) => {
    try {
      const id = req.body?.idPelaporan
        ?? req.query?.idPelaporan
        ?? req.params?.idPelaporan
        ?? req.body?.id
        ?? req.query?.id;
      const data = await this.service.updateStatusSelesai(id);
      return successEnvelope(res, 201, 'Sukses update status selesai', data);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = TaskController;
