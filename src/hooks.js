import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Título de la pestaña por página. */
export function useTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · Valle Construcciones` : 'Valle Construcciones · Paneles SIP'
  }, [titulo])
}

/** Vuelve arriba al cambiar de página y activa la animación de aparición (.rv). */
export function usePageEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const destino = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (destino) setTimeout(() => destino.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    else window.scrollTo(0, 0)
    const els = document.querySelectorAll('.rv:not(.in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname, hash])
}
