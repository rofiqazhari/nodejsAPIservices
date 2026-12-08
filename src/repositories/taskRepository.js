class TaskRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async listByDateAndStatus(start, end, statusNumber) {
    const [rows] = await this.pool.query(
      `SELECT ir.idPelaporan, ir.tglPelaporan,
              u.namaUser AS Pelapor, u.bagianUser AS Bagian,
              l.namaLokasi AS Lokasi, ic.namaKategori AS Kategori,
              ir.isiPelaporan, ir.hasilPerbaikan, ir.tglPerbaikan,ir.estimasiProses, ir.status, ir.tglProses, ir.tglSelesai,
              technician.namaTeknisi AS Teknisi, assets.namaAset AS Aset, assets.limitBiayaRepair AS batasBiaya
       FROM issues_report ir
       LEFT JOIN users u ON u.idUser = ir.userPelaporan
       LEFT JOIN locations l ON l.idLokasi = ir.idLokasi
       LEFT JOIN issues_category ic ON ic.idKategori = ir.idKategori
       LEFT JOIN technician ON technician.idTeknisi = ir.idTeknisi
       LEFT JOIN assets ON assets.idAset = ir.idAset
       WHERE ir.tglPelaporan >= ? AND ir.tglPelaporan <= ? AND ir.status = ?
       ORDER BY ir.tglPelaporan DESC`,
      [start, end, statusNumber],
    );
    return rows;
  }

  async findById(id) {
    const [rows] = await this.pool.query(
      `SELECT ir.idPelaporan, ir.tglPelaporan,
              u.namaUser AS Pelapor, u.bagianUser AS Bagian,
              l.namaLokasi AS Lokasi, ic.namaKategori AS Kategori,
              ir.isiPelaporan, ir.hasilPerbaikan, ir.tglPerbaikan,ir.estimasiProses, ir.status, ir.tglProses, ir.tglSelesai,
              technician.namaTeknisi AS Teknisi, assets.namaAset AS Aset, assets.limitBiayaRepair AS batasBiaya
       FROM issues_report ir
       LEFT JOIN users u ON u.idUser = ir.userPelaporan
       LEFT JOIN locations l ON l.idLokasi = ir.idLokasi
       LEFT JOIN technician ON technician.idTeknisi = ir.idTeknisi
       LEFT JOIN assets ON assets.idAset = ir.idAset
       LEFT JOIN issues_category ic ON ic.idKategori = ir.idKategori
       WHERE ir.idPelaporan = ?`,
      [id],
    );
    return rows[0] || null;
  }

  async updateStatus(id, statusNumber, estimate) {
    const [result] = await this.pool.execute(
      `UPDATE issues_report
       SET status = ?,
           estimasiProses = COALESCE(?, estimasiProses),
           tglProses = CURRENT_TIMESTAMP
       WHERE idPelaporan = ?`,
      [statusNumber, estimate ?? null, id],
    );
    return result.affectedRows;
  }

  async updateResult(id, hasilPerbaikan, biayaPerbaikan) {
    const costProvided = biayaPerbaikan !== undefined
      && biayaPerbaikan !== null
      && biayaPerbaikan !== '';
    const sql = costProvided
      ? `UPDATE issues_report
         SET hasilPerbaikan = ?, biayaPerbaikan = ?, tglPerbaikan = CURRENT_TIMESTAMP
         WHERE idPelaporan = ?`
      : `UPDATE issues_report
         SET hasilPerbaikan = ?, tglPerbaikan = CURRENT_TIMESTAMP
         WHERE idPelaporan = ?`;
    const params = costProvided
      ? [hasilPerbaikan, Number(biayaPerbaikan), id]
      : [hasilPerbaikan, id];
    const [result] = await this.pool.execute(sql, params);
    return result.affectedRows;
  }

  async complete(id) {
    const [result] = await this.pool.execute(
      `UPDATE issues_report
       SET status = 2,
           tglSelesai = CURRENT_TIMESTAMP
       WHERE idPelaporan = ?`,
      [id],
    );
    return result.affectedRows;
  }
}

module.exports = TaskRepository;
