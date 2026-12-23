import { HttpError, archivosMedia, borrarMedia, bd, desdeFila, json, limpiar, ruta } from '../../../../server/lib.js'

async function buscar(db, id) {
  const fila = await db.prepare('SELECT * FROM modelos WHERE id = ?').bind(Number(id)).first()
  if (!fila) throw new HttpError(404, 'Modelo no encontrado')
  return desdeFila(fila)
}

export const onRequestGet = ruta(async ({ env, params }) => json(await buscar(await bd(env), params.id)))

export const onRequestPut = ruta(async ({ env, params, request }) => {
  const db = await bd(env)
  const antes = await buscar(db, params.id)
  const { cols, data } = limpiar(await request.json().catch(() => null))
  try {
    await db
      .prepare("UPDATE modelos SET slug=?, linea=?, nombre=?, m2=?, dormitorios=?, banos=?, pisos=?, precio=?, etiqueta=?, orden=?, publicado=?, data=?, actualizado=datetime('now') WHERE id=?")
      .bind(cols.slug, cols.linea, cols.nombre, cols.m2, cols.dormitorios, cols.banos, cols.pisos, cols.precio, cols.etiqueta, cols.orden, cols.publicado, JSON.stringify(data), antes.id)
      .run()
  } catch (e) {
    if (String(e).includes('UNIQUE')) throw new HttpError(409, `Ya existe un modelo con la dirección "${cols.slug}". Cambia el nombre o la dirección.`)
    throw e
  }
  // Borra de KV las fotos/PDF que se quitaron del modelo.
  const quedan = new Set(archivosMedia(data))
  await borrarMedia(env, archivosMedia(antes).filter((k) => !quedan.has(k)))
  return json({ ok: true, slug: cols.slug })
})

export const onRequestDelete = ruta(async ({ env, params }) => {
  const db = await bd(env)
  const m = await buscar(db, params.id)
  await db.prepare('DELETE FROM modelos WHERE id = ?').bind(m.id).run()
  await borrarMedia(env, archivosMedia(m))
  return json({ ok: true })
})
