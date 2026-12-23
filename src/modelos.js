import { useEffect, useState } from 'react'
import seed from './modelos-seed.json'

/** $11.200.000 */
export const clp = (n) => `$${String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
/** 75 / 62,5 → "75" / "62,5" */
export const m2txt = (n) => String(Number(n)).replace('.', ',')
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`

/**
 * Modelos publicados, desde la API del sitio (D1). Si la API no responde
 * (desarrollo sin wrangler, o base aún sin conectar) usa los datos de ejemplo del repo.
 */
export async function cargarModelos() {
  try {
    const r = await fetch('/api/modelos')
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw new Error('sin API')
    return await r.json()
  } catch {
    return seed.filter((m) => m.publicado)
  }
}

export function useModelos() {
  const [modelos, setModelos] = useState(null)
  useEffect(() => {
    let vivo = true
    cargarModelos().then((m) => vivo && setModelos(m))
    return () => { vivo = false }
  }, [])
  return { modelos: modelos ?? [], cargando: modelos === null }
}
