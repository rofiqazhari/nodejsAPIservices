function successEnvelope(res, statusCode, message, data) {
  return res.status(statusCode).json({
    response_status: 'success',
    status: 'success',
    response_message: message,
    message,
    response_data: data,
    data,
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
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  };

  detail = async (req, res, next) => {
    try {
      const data = await this.service.detail(req.params.id);
      res.status(200).json(data);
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
      const data = await this.service.updateStatusProses(id);
      return successEnvelope(res, 200, 'Task status updated to proses', data);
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
      const data = await this.service.updateResult(id, result);
      return successEnvelope(res, 200, 'Repair result updated', data);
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
      return successEnvelope(res, 200, 'Task status updated to selesai', data);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = TaskController;
