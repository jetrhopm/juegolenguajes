-- =========================================================================
-- LA MAZMORRA DEL CÓDIGO — Esquema MySQL
-- PREPARADO para el final: la capa RPG / progreso usará estas tablas.
-- El juego funciona SIN esto (usa localStorage). Importa cuando quieras
-- persistencia en servidor.
--
-- Importar:   C:\xampp\mysql\bin\mysql.exe -u root -p < db/schema.sql
-- =========================================================================

CREATE DATABASE IF NOT EXISTS mazmorra
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mazmorra;

-- Jugadores -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS players (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  username    VARCHAR(60) NOT NULL UNIQUE,
  email       VARCHAR(120) DEFAULT NULL,
  xp          INT NOT NULL DEFAULT 0,
  coins       INT NOT NULL DEFAULT 0,
  rank_index  TINYINT NOT NULL DEFAULT 0,
  correct     INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Progreso por (lenguaje, nivel) -------------------------------------------
CREATE TABLE IF NOT EXISTS progress (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  player_id   INT NOT NULL,
  lang        VARCHAR(16) NOT NULL,
  level       TINYINT NOT NULL,
  last_idx    TINYINT NOT NULL DEFAULT 0,   -- último ejercicio (0..19)
  completed   TINYINT(1) NOT NULL DEFAULT 0,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_player_lang_level (player_id, lang, level),
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Registro de respuestas (para estadísticas / modo examen) ------------------
CREATE TABLE IF NOT EXISTS attempts (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  player_id   INT NOT NULL,
  lang        VARCHAR(16) NOT NULL,
  level       TINYINT NOT NULL,
  exercise    TINYINT NOT NULL,             -- 1..20
  is_correct  TINYINT(1) NOT NULL,
  hints_used  TINYINT NOT NULL DEFAULT 0,
  mode        VARCHAR(16) NOT NULL DEFAULT 'entrenamiento',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Catálogo de mazmorras (capa RPG futura) -----------------------------------
CREATE TABLE IF NOT EXISTS dungeons (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  name   VARCHAR(80) NOT NULL,
  lang   VARCHAR(16) DEFAULT NULL,
  level  TINYINT DEFAULT NULL
) ENGINE=InnoDB;

INSERT INTO dungeons (name) VALUES
  ('Mazmorra de Variables'), ('Mazmorra de Condicionales'),
  ('Mazmorra de Ciclos'),    ('Mazmorra de Arrays'),
  ('Mazmorra de Funciones'), ('Mazmorra de Bugs'),
  ('Mazmorra Final de Algoritmos');
