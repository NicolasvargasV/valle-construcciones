// Sirve los archivos subidos desde el panel (fotos y PDF guardados en KV).
export async function onRequestGet({ env, params }) {
  const clave = [].concat(params.path || []).join('/')
  if (!env.MEDIA || !/^u\/[\w-]+\.(jpg|png|webp|avif|pdf)$/.test(clave)) return new Response('No encontrado', { status: 404 })
  const { value, metadata } = await env.MEDIA.getWithMetadata(clave, { type: 'arrayBuffer' })
  if (!value) return new Response('No encontrado', { status: 404 })
  return new Response(value, {
    headers: {
      'content-type': metadata?.tipo || 'application/octet-stream',
      'cache-control': 'public, max-age=31536000, immutable', // el nombre es único: nunca cambia
      'x-content-type-options': 'nosniff',
    },
  })
}
