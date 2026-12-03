import { Link } from 'react-router-dom'
import { useTitle } from '../hooks.js'

export default function NoEncontrada() {
  useTitle('Página no encontrada')
  return (
    <section className="notfound">
      <div className="wrap">
        <span className="eyebrow">Error 404</span>
        <h1>Esta página no existe</h1>
        <p>Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <Link className="btn" to="/">Volver al inicio</Link>
      </div>
    </section>
  )
}
