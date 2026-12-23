import { HttpError, bd, desdeFila, json, limpiar, ruta } from '../../../../server/lib.js'

export const onRequestGet = ruta(async ({ env }) => {
  const db = await bd(env)
  const { results } = await db.prepare('SELECT * FROM modelos ORDER BY linea, orden, id').all()
  return json(results.map(desdeFila))
})

export const onRequestPost = ruta(async ({ env, request }) => {
  const db = await bd(env)
  const { cols, data } = limpiar(await request.json().catch(() => null))
  try {
    const r = await db
      .prepare('INSERT INTO modelos (slug, linea, nombre, m2, dormitorios, banos, pisos, precio, etiqueta, orden, publicado, data) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(cols.slug, cols.linea, cols.nombre, cols.m2, cols.dormitorios, cols.banos, cols.pisos, cols.precio, cols.etiqueta, cols.orden, cols.publicado, JSON.stringify(data))
      .run()
    return json({ id: r.meta.last_row_id, slug: cols.slug }, 201)
  } catch (e) {
    if (String(e).includes('UNIQUE')) throw new HttpError(409, `Ya existe un modelo con la dirección "${cols.slug}". Cambia el nombre o la dirección.`)
    throw e
  }
})
