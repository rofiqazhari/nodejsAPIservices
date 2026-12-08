// Helper untuk menyeragamkan format response sukses.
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

  // 1) List Tugas
  list = async (req, res, next) => {
    try {
      // Controller sedang memanggil fungsi list di layer service dan mengirim 3 parameter
      const data = await this.service.list(
        req.params.tgl1,
        req.params.tgl2,
        req.params.status,
      );

      // Controller menerima data dari service dan mengirimkannya ke client melalui successEnvelope
      return successEnvelope(res, 200, 'Daftar tugas ditemukan', data);
    } catch (error) {
      next(error);
    }
  };

  // 2) Detail Tugas
  detail = async (req, res, next) => {
    try {
      const data = await this.service.detail(req.params.id);
      return successEnvelope(res, 200, 'Detail tugas ditemukan', data);
    } catch (error) {
      next(error);
    }
  };

  // 3) Update Status Proses
  updateStatusProses = async (req, res, next) => {
    try {
      // Controller sedang memanggil fungsi updateStatusProses di layer service dan mengirim 2 parameter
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

      // Controller menerima data dari service dan mengirimkannya ke client melalui successEnvelope
      return successEnvelope(res, 201, 'Sukses update status proses', data);
    } catch (error) {
      next(error);
    }
  };

  // 4) Update Hasil Perbaikan
  updateResult = async (req, res, next) => {
    try {
      // Controller sedang memanggil fungsi updateResult di layer service dan mengirim 3 parameter
      const id = req.body?.idPelaporan
        ?? req.query?.idPelaporan
        ?? req.params?.idPelaporan
        ?? req.body?.id
        ?? req.query?.id;
      const result = req.body?.hasilPerbaikan ?? req.body?.hasil_perbaikan;
      const cost = req.body?.biayaPerbaikan
        ?? req.body?.biaya_perbaikan
        ?? req.body?.biaya;
      const data = await this.service.updateResult(id, result, cost);

      // Controller menerima data dari service dan mengirimkannya ke client melalui successEnvelope
      return successEnvelope(res, 201, 'Sukses update hasil perbaikan', data);
    } catch (error) {
      next(error);
    }
  };

  // 5) Update Status Selesai
  updateStatusSelesai = async (req, res, next) => {
    try {
      // Controller sedang memanggil fungsi updateStatusSelesai di layer service dan mengirim 1 parameter
      const id = req.body?.idPelaporan
        ?? req.query?.idPelaporan
        ?? req.params?.idPelaporan
        ?? req.body?.id
        ?? req.query?.id;
      const data = await this.service.updateStatusSelesai(id);

      // Controller menerima data dari service dan mengirimkannya ke client melalui successEnvelope
      return successEnvelope(res, 201, 'Sukses update status selesai', data);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = TaskController;
