class TaskRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async listByDateAndStatus(start, end, statusNumber) {
    const [rows] = await this.pool.query(
      `SELECT ir.idPelaporan, ir.tglPelaporan,
              u.namaUser AS Pelapor, u.bagianUser AS Bagian,
              l.namaLokasi AS Lokasi, ic.namaKategori AS Kategori,
              ir.isiPelaporan, ir.hasilPerbaikan, ir.tglPerbaikan,ir.estimasiProses, ir.status,
              technician.namaTeknisi AS Teknisi, assets.namaAset AS Aset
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
              ir.isiPelaporan, ir.hasilPerbaikan, ir.tglPerbaikan,ir.estimasiProses, ir.status,
              technician.namaTeknisi AS Teknisi, assets.namaAset AS Aset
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

  async updateStatus(id, statusNumber) {
    const [result] = await this.pool.execute(
      'UPDATE issues_report SET status = ? WHERE idPelaporan = ?',
      [statusNumber, id],
    );
    return result.affectedRows;
  }

  async updateResult(id, hasilPerbaikan) {
    const [result] = await this.pool.execute(
      `UPDATE issues_report
       SET hasilPerbaikan = ?, tglPerbaikan = CURRENT_TIMESTAMP
       WHERE idPelaporan = ?`,
      [hasilPerbaikan, id],
    );
    return result.affectedRows;
  }

  async complete(id) {
    const [result] = await this.pool.execute(
      `UPDATE issues_report
       SET status = 2,
           tglPerbaikan = COALESCE(tglPerbaikan, CURRENT_TIMESTAMP)
       WHERE idPelaporan = ?`,
      [id],
    );
    return result.affectedRows;
  }
}

module.exports = TaskRepository;
