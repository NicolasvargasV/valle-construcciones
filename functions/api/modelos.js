import { bd, desdeFila, json, ruta } from '../../server/lib.js'

// Público: solo modelos publicados.
export const onRequestGet = ruta(async ({ env, request }) => {
  const db = await bd(env)
  const linea = new URL(request.url).searchParams.get('linea')
  const { results } = linea
    ? await db.prepare('SELECT * FROM modelos WHERE publicado = 1 AND linea = ? ORDER BY orden, id').bind(linea).all()
    : await db.prepare('SELECT * FROM modelos WHERE publicado = 1 ORDER BY orden, id').all()
  return json(results.map(desdeFila))
})
