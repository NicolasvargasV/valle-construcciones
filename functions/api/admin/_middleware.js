import { haySesion, json } from '../../../server/lib.js'

// Todo lo que cuelga de /api/admin exige sesión de administrador.
export async function onRequest({ request, env, next }) {
  if (!(await haySesion(request, env))) return json({ error: 'No autorizado' }, 401)
  return next()
}
