class TaskRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async listByDateAndStatus(start, end, statusNumber) {
    const { rows } = await this.pool.query(
      `SELECT ir.idpelaporan AS "idPelaporan", ir.tglpelaporan AS "tglPelaporan",
              u.namauser AS "Pelapor", u.bagianuser AS "Bagian",
              l.namalokasi AS "Lokasi", ic.namakategori AS "Kategori",
              ir.isipelaporan AS "isiPelaporan", ir.hasilperbaikan AS "hasilPerbaikan",
              ir.tglperbaikan AS "tglPerbaikan", ir.estimasiproses AS "estimasiProses",
              ir.status, ir.tglproses AS "tglProses", ir.tglselesai AS "tglSelesai",
              technician.namateknisi AS "Teknisi",
              assets.namaaset AS "Aset",
              assets.limitbiayarepair AS "batasBiaya"
       FROM issues_report ir
       LEFT JOIN users u ON u.iduser = ir.userpelaporan
       LEFT JOIN locations l ON l.idlokasi = ir.idlokasi
       LEFT JOIN issues_category ic ON ic.idkategori = ir.idkategori
       LEFT JOIN technician ON technician.idteknisi = ir.idteknisi
       LEFT JOIN assets ON assets.idaset = ir.idaset
       WHERE ir.tglpelaporan >= $1 AND ir.tglpelaporan <= $2 AND ir.status = $3
       ORDER BY ir.tglpelaporan DESC`,
      [start, end, statusNumber],
    );
    return rows;
  }

  async findById(id) {
    const { rows } = await this.pool.query(
      `SELECT ir.idpelaporan AS "idPelaporan", ir.tglpelaporan AS "tglPelaporan",
              u.namauser AS "Pelapor", u.bagianuser AS "Bagian",
              l.namalokasi AS "Lokasi", ic.namakategori AS "Kategori",
              ir.isipelaporan AS "isiPelaporan", ir.hasilperbaikan AS "hasilPerbaikan",
              ir.tglperbaikan AS "tglPerbaikan", ir.estimasiproses AS "estimasiProses",
              ir.status, ir.tglproses AS "tglProses", ir.tglselesai AS "tglSelesai",
              technician.namateknisi AS "Teknisi",
              assets.namaaset AS "Aset",
              assets.limitbiayarepair AS "batasBiaya"
       FROM issues_report ir
       LEFT JOIN users u ON u.iduser = ir.userpelaporan
       LEFT JOIN locations l ON l.idlokasi = ir.idlokasi
       LEFT JOIN technician ON technician.idteknisi = ir.idteknisi
       LEFT JOIN assets ON assets.idaset = ir.idaset
       LEFT JOIN issues_category ic ON ic.idkategori = ir.idkategori
       WHERE ir.idpelaporan = $1`,
      [id],
    );
    return rows[0] || null;
  }

  async updateStatus(id, statusNumber, estimate) {
    const result = await this.pool.query(
      `UPDATE issues_report
       SET status = $1,
           estimasiproses = COALESCE($2, estimasiproses),
           tglproses = CURRENT_TIMESTAMP
       WHERE idpelaporan = $3`,
      [statusNumber, estimate ?? null, id],
    );
    return result.rowCount;
  }

  async updateResult(id, hasilPerbaikan, biayaPerbaikan) {
    const costProvided = biayaPerbaikan !== undefined
      && biayaPerbaikan !== null
      && biayaPerbaikan !== '';
    const sql = costProvided
      ? `UPDATE issues_report
         SET hasilperbaikan = $1, biayaperbaikan = $2, tglperbaikan = CURRENT_TIMESTAMP
         WHERE idpelaporan = $3`
      : `UPDATE issues_report
         SET hasilperbaikan = $1, tglperbaikan = CURRENT_TIMESTAMP
         WHERE idpelaporan = $2`;
    const params = costProvided
      ? [hasilPerbaikan, Number(biayaPerbaikan), id]
      : [hasilPerbaikan, id];
    const result = await this.pool.query(sql, params);
    return result.rowCount;
  }

  async complete(id) {
    const result = await this.pool.query(
      `UPDATE issues_report
       SET status = 2,
           tglselesai = CURRENT_TIMESTAMP
       WHERE idpelaporan = $1`,
      [id],
    );
    return result.rowCount;
  }
}

module.exports = TaskRepository;
