// Genera db/seed.sql con la tabla y los modelos de src/modelos-seed.json.
//   node scripts/seed-sql.mjs
//   npx wrangler d1 execute valle-db --local --file db/seed.sql      (pruebas en tu PC)
//   npx wrangler d1 execute valle-db --remote --file db/seed.sql     (sitio en producción)
import { readFileSync, writeFileSync } from 'node:fs'
import { SCHEMA, INDICE } from '../server/schema.js'

const q = (s) => `'${String(s).replace(/'/g, "''")}'`
const modelos = JSON.parse(readFileSync(new URL('../src/modelos-seed.json', import.meta.url), 'utf8'))
const filas = modelos.map((m) => {
  const { id, slug, linea, nombre, m2, dormitorios, banos, pisos, precio, etiqueta, orden, publicado, ...data } = m
  return `INSERT OR IGNORE INTO modelos (slug, linea, nombre, m2, dormitorios, banos, pisos, precio, etiqueta, orden, publicado, data) VALUES (${[
    q(slug), q(linea), q(nombre), m2, dormitorios, banos, pisos, precio, q(etiqueta), orden, publicado ? 1 : 0, q(JSON.stringify(data)),
  ].join(', ')});`
})
writeFileSync(new URL('../db/seed.sql', import.meta.url), [`${SCHEMA};`, `${INDICE};`, ...filas, ''].join('\n'))
console.log(`db/seed.sql listo (${modelos.length} modelo/s)`)
