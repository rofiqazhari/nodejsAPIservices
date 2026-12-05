const express = require('express');

function createTaskRouter(controller) {
  const router = express.Router();
  router.get('/', (req, res) => res.send("Server API Repair Management System"));
  router.get('/task_list/:tgl1/:tgl2/:status', controller.list);
  router.get('/task_detail/:id', controller.detail);
  router.put('/task/update_status_proses', controller.updateStatusProses);
  router.put('/task/update_hasil', controller.updateResult);
  router.put('/task/update_status_selesai', controller.updateStatusSelesai);
  return router;
}

module.exports = createTaskRouter;
