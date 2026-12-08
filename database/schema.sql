CREATE DATABASE IF NOT EXISTS repairdb;
USE repairdb;

CREATE TABLE IF NOT EXISTS users (
  idUser INT PRIMARY KEY,
  namaUser VARCHAR(255) NOT NULL,
  bagianUser VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS locations (
  idLokasi INT PRIMARY KEY,
  namaLokasi VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS issues_category (
  idKategori INT PRIMARY KEY,
  namaKategori VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS technician (
  idTeknisi INT PRIMARY KEY,
  namaTeknisi VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS assets_category (
  idKategoriAset INT PRIMARY KEY,
  namaKategoriAset VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS assets (
  idAset INT PRIMARY KEY,
  namaAset VARCHAR(255) NOT NULL,
  idKategoriAset INT,
  limitBiayaRepair DECIMAL(15,2) NULL
);

CREATE TABLE IF NOT EXISTS issues_report (
  idPelaporan INT PRIMARY KEY AUTO_INCREMENT,
  tglPelaporan DATETIME NOT NULL,
  userPelaporan INT,
  idLokasi INT,
  idKategori INT,
  idAset INT,
  isiPelaporan TEXT,
  status TINYINT NOT NULL DEFAULT 0,
  hasilPerbaikan TEXT,
  estimasiProses VARCHAR(255) NULL,
  biayaPerbaikan DECIMAL(15,2) NULL,
  tglPerbaikan DATETIME NULL
);
