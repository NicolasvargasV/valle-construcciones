import { SCHEMA, INDICE } from './schema.js'

export const LINEAS = ['clasica', 'mediterranea', 'contemporanea']

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  })

/** Envuelve un handler: errores controlados → JSON con su código; el resto → 500 sin detalles. */
export const ruta = (fn) => async (ctx) => {
  try {
    return await fn(ctx)
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status)
    console.error(e)
    return json({ error: 'Error del servidor' }, 500)
  }
}

/* ---------- Sesión de administrador (cookie firmada con HMAC) ---------- */
const enc = new TextEncoder()
const COOKIE = 'vc_admin'
const DURACION = 12 * 60 * 60 // segundos

async function firmar(secreto, texto) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(texto)))
  return [...sig].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function iguales(a, b) {
  if (a.length !== b.length) return false
  let r = 0
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return r === 0
}

export function configurado(env) {
  return Boolean(env.ADMIN_PASSWORD && env.SESSION_SECRET && env.SESSION_SECRET.length >= 16)
}

export async function claveCorrecta(env, clave) {
  // Se comparan las firmas de ambas claves: misma longitud siempre y tiempo constante.
  const [a, b] = await Promise.all([firmar(env.SESSION_SECRET, String(clave)), firmar(env.SESSION_SECRET, env.ADMIN_PASSWORD)])
  return iguales(a, b)
}

export async function cookieSesion(env, request) {
  const exp = String(Date.now() + DURACION * 1000)
  const valor = `${exp}.${await firmar(env.SESSION_SECRET, exp)}`
  const seguro = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE}=${valor}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${DURACION}${seguro}`
}

export const cookieBorrar = () => `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`

export async function haySesion(request, env) {
  if (!configurado(env)) return false
  const m = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`))
  if (!m) return false
  const [exp, sig] = m[1].split('.')
  if (!exp || !sig || Number(exp) < Date.now()) return false
  return iguales(sig, await firmar(env.SESSION_SECRET, exp))
}

/* ---------- Base de datos ---------- */
let lista = false
export async function bd(env) {
  if (!env.DB) throw new HttpError(500, 'La base de datos (D1) no está conectada')
  if (!lista) {
    await env.DB.prepare(SCHEMA).run()
    await env.DB.prepare(INDICE).run()
    lista = true
  }
  return env.DB
}

/* ---------- Validación de modelos ---------- */
const txt = (v, max = 200) => String(v ?? '').trim().slice(0, max)
const num = (v, def = 0) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Number(v) : def)
const lineas = (v, max = 40) => (Array.isArray(v) ? v : []).map((x) => txt(x)).filter(Boolean).slice(0, max)
// Solo rutas del mismo sitio (/img/…, /media/…) o https. Evita javascript: y similares.
const url = (v) => {
  const u = txt(v, 500)
  return /^(\/(?!\/)|https:\/\/)/.test(u) ? u : ''
}

export const slugify = (s) =>
  String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)

export function limpiar(b) {
  if (!b || typeof b !== 'object') throw new HttpError(400, 'Datos inválidos')
  const nombre = txt(b.nombre, 80)
  if (!nombre) throw new HttpError(400, 'El nombre es obligatorio')
  if (!LINEAS.includes(b.linea)) throw new HttpError(400, 'Línea inválida')
  const slug = slugify(txt(b.slug, 80) || nombre)
  if (!slug) throw new HttpError(400, 'El nombre no genera una dirección válida')
  const entero = (v, def, min = 0, max = 1e9) => Math.min(max, Math.max(min, Math.round(num(v, def))))

  const cols = {
    slug,
    linea: b.linea,
    nombre,
    m2: Math.min(10000, Math.max(0, num(b.m2))),
    dormitorios: entero(b.dormitorios, 0, 0, 20),
    banos: entero(b.banos, 0, 0, 20),
    pisos: entero(b.pisos, 1, 1, 10),
    precio: entero(b.precio, 0),
    etiqueta: txt(b.etiqueta, 40),
    orden: entero(b.orden, 100, 0, 100000),
    publicado: b.publicado ? 1 : 0,
  }
  const data = {
    descripcion: txt(b.descripcion, 2000),
    recintos: lineas(b.recintos, 12),
    fotos: (Array.isArray(b.fotos) ? b.fotos : []).map(url).filter(Boolean).slice(0, 40),
    pdf: url(b.pdf),
    adicionales: (Array.isArray(b.adicionales) ? b.adicionales : [])
      .map((a, i) => ({ id: slugify(txt(a?.id) || txt(a?.nombre)) || `adicional-${i + 1}`, nombre: txt(a?.nombre, 80), detalle: txt(a?.detalle, 120), precio: entero(a?.precio, 0) }))
      .filter((a) => a.nombre)
      .slice(0, 20),
    superficie: lineas(b.superficie, 10),
    distribucion: lineas(b.distribucion, 20),
    sistema: {
      texto: txt(b.sistema?.texto, 160),
      espesores: (Array.isArray(b.sistema?.espesores) ? b.sistema.espesores : [])
        .map((e) => ({ valor: txt(e?.valor, 20), etiqueta: txt(e?.etiqueta, 30) }))
        .filter((e) => e.valor)
        .slice(0, 6),
    },
  }
  return { cols, data }
}

export function desdeFila(r) {
  let extra = {}
  try { extra = JSON.parse(r.data || '{}') } catch { /* fila dañada: se muestra sin extras */ }
  return {
    id: r.id, slug: r.slug, linea: r.linea, nombre: r.nombre, m2: r.m2, dormitorios: r.dormitorios, banos: r.banos,
    pisos: r.pisos, precio: r.precio, etiqueta: r.etiqueta, orden: r.orden, publicado: !!r.publicado,
    descripcion: '', recintos: [], fotos: [], pdf: '', adicionales: [], superficie: [], distribucion: [],
    sistema: { texto: '', espesores: [] },
    ...extra,
  }
}

/** Archivos propios (KV) que usa un modelo, para borrarlos cuando ya no se necesitan. */
export function archivosMedia(m) {
  return [...(m.fotos || []), m.pdf].filter((u) => typeof u === 'string' && u.startsWith('/media/')).map((u) => u.slice(7))
}
export async function borrarMedia(env, claves) {
  if (env.MEDIA) await Promise.all(claves.map((k) => env.MEDIA.delete(k)))
}
