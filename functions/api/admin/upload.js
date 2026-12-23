import { HttpError, json, ruta } from '../../../server/lib.js'

const TIPOS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'application/pdf': 'pdf' }
const MAX = 20 * 1024 * 1024 // KV admite hasta 25 MB por archivo

export const onRequestPost = ruta(async ({ env, request }) => {
  if (!env.MEDIA) throw new HttpError(500, 'El almacenamiento de archivos (KV) no está conectado')
  const form = await request.formData().catch(() => null)
  const archivo = form?.get('archivo')
  if (!archivo || typeof archivo === 'string') throw new HttpError(400, 'Falta el archivo')
  const ext = TIPOS[archivo.type]
  if (!ext) throw new HttpError(400, 'Formato no permitido (usa JPG, PNG, WebP o PDF)')
  if (archivo.size > MAX) throw new HttpError(413, 'El archivo supera los 20 MB')
  const clave = `u/${crypto.randomUUID()}.${ext}`
  await env.MEDIA.put(clave, await archivo.arrayBuffer(), { metadata: { tipo: archivo.type } })
  return json({ url: `/media/${clave}` }, 201)
})
