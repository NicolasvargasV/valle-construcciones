import { HttpError, bd, claveCorrecta, configurado, cookieBorrar, cookieSesion, haySesion, json, ruta } from '../../server/lib.js'

// GET: ¿hay sesión?  POST: iniciar sesión.  DELETE: cerrar sesión.
export const onRequestGet = ruta(async ({ request, env }) => json({ admin: await haySesion(request, env), configurado: configurado(env) }))

export const onRequestPost = ruta(async ({ request, env }) => {
  if (!configurado(env)) throw new HttpError(500, 'Falta configurar ADMIN_PASSWORD y SESSION_SECRET (mín. 16 caracteres)')
  const { clave } = await request.json().catch(() => ({}))
  if (!clave || !(await claveCorrecta(env, clave))) {
    await new Promise((r) => setTimeout(r, 800)) // frena los intentos por fuerza bruta
    throw new HttpError(401, 'Clave incorrecta')
  }
  await bd(env) // aprovecha de crear la tabla
  return json({ ok: true }, 200, { 'set-cookie': await cookieSesion(env, request) })
})

export const onRequestDelete = ruta(async () => json({ ok: true }, 200, { 'set-cookie': cookieBorrar() }))
