# Repair Tasks REST API

Express REST API for the MySQL `repairdb` repair-report database. It uses
`mysql2/promise`, clean route/controller/service/repository layers, centralized
error handling, and environment configuration.

## Requirements

- Node.js 18 or newer
- MySQL/MariaDB database named `repairdb`

## Setup

```bash
npm install
cp .env.example .env
npm start
```

Configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in
`.env`. The service listens on `PORT` (default `3000`).

## Status mapping

| Database value | API value |
|---|---|
| `0` | `belum` |
| `1` | `proses` |
| `2` | `selesai` |

String and numeric status inputs are accepted for the list endpoint.

## API

### List tasks

`tgl1` and `tgl2` accept `YYYY-MM-DD` or full datetime strings. Date-only values
are expanded to `00:00:00` and `23:59:59`.

```bash
curl "http://localhost:3000/task_list/2026-01-01/2026-01-31/proses"
```

Sample list response:

```json
{
  "code": 200,
  "status": "success",
  "message": "Daftar tugas ditemukan",
  "data": [
    {
      "idPelaporan": 7,
      "tglPelaporan": "2026-01-15T08:30:00.000Z",
      "Pelapor": "Budi",
      "Bagian": "IT",
      "Lokasi": "Gedung A",
      "Kategori": "Jaringan",
      "isiPelaporan": "Internet tidak dapat digunakan",
      "status": "proses"
    }
  ]
}
```

### Task detail

```bash
curl "http://localhost:3000/task_detail/7"
```

### Set status to process

```bash
curl -X PUT "http://localhost:3000/task/update_status_proses" \
  -H "Content-Type: application/json" \
  -d '{"idPelaporan": 7}'
```

The ID is also accepted as `id` or as a query parameter:

```bash
curl -X PUT "http://localhost:3000/task/update_status_proses?idPelaporan=7"
```

### Update repair result

```bash
curl -X PUT "http://localhost:3000/task/update_hasil" \
  -H "Content-Type: application/json" \
  -d '{"idPelaporan": 7, "hasilPerbaikan": "LAN dan switch telah diperbaiki"}'
```

`hasil_perbaikan` is accepted as an alias.
`batasBiaya` tidak perlu dikirim manual; batas biaya otomatis diambil dari
`assets.limitBiayaRepair` berdasarkan aset pada task.

### Set status to complete

```bash
curl -X PUT "http://localhost:3000/task/update_status_selesai" \
  -H "Content-Type: application/json" \
  -d '{"idPelaporan": 7}'
```

Update endpoints return a response envelope:

```json
{
  "response_status": "success",
  "status": "success",
  "response_message": "Task status updated to proses",
  "message": "Task status updated to proses",
  "response_data": {},
  "data": {}
}
```

HTTP status codes are `200` for success, `400` for invalid input, `404` for a
missing task/route, `422` for business-rule failures, and `500` for
server/database errors. Update endpoints return `201` for successful updates.

## Database schema/seed reference

An importable reference is available at [`database/schema.sql`](database/schema.sql).

The implementation expects this minimum `repairdb` shape:

```sql
CREATE TABLE users (
  idUser INT PRIMARY KEY,
  namaUser VARCHAR(255) NOT NULL,
  bagianUser VARCHAR(255)
);

CREATE TABLE locations (
  idLokasi INT PRIMARY KEY,
  namaLokasi VARCHAR(255) NOT NULL
);

CREATE TABLE issues_category (
  idKategori INT PRIMARY KEY,
  namaKategori VARCHAR(255) NOT NULL
);

CREATE TABLE issues_report (
  idPelaporan INT PRIMARY KEY AUTO_INCREMENT,
  tglPelaporan DATETIME NOT NULL,
  userPelaporan INT,
  idLokasi INT,
  idKategori INT,
  isiPelaporan TEXT,
  status TINYINT NOT NULL DEFAULT 0,
  hasilPerbaikan TEXT,
  tglPerbaikan DATETIME NULL
);
```

The database also may contain `assets`, `assets_category`, and `technician`;
they are not required by these five task endpoints.
