// Esquema de la base D1. Se crea sola la primera vez (ver asegurarTabla) y también va en db/seed.sql.
export const SCHEMA = `CREATE TABLE IF NOT EXISTS modelos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  linea TEXT NOT NULL,
  nombre TEXT NOT NULL,
  m2 REAL NOT NULL DEFAULT 0,
  dormitorios INTEGER NOT NULL DEFAULT 0,
  banos INTEGER NOT NULL DEFAULT 0,
  pisos INTEGER NOT NULL DEFAULT 1,
  precio INTEGER NOT NULL DEFAULT 0,
  etiqueta TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 100,
  publicado INTEGER NOT NULL DEFAULT 1,
  data TEXT NOT NULL DEFAULT '{}',
  actualizado TEXT NOT NULL DEFAULT (datetime('now'))
)`
export const INDICE = `CREATE INDEX IF NOT EXISTS idx_modelos_linea ON modelos(linea, publicado, orden)`
