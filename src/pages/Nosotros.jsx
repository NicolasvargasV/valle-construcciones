import { Link } from 'react-router-dom'
import { useTitle } from '../hooks.js'
import { CtaBand, Marquee, PageHero } from '../components/Bloques.jsx'
import { Valores } from './Inicio.jsx'
import * as I from '../icons.jsx'

export default function Nosotros() {
  useTitle('Nosotros')
  return (
    <>
      <PageHero eyebrow="Quiénes somos" titulo="Valle Construcciones"
        texto="Desde Catemu construimos y despachamos soluciones SIP a todo Chile." />

      <section className="about">
        <div className="wrap">
          <div className="grid">
            <div className="pic rv">
              <img src="/img/hero.jpg" alt="Obra terminada con paneles SIP" loading="lazy" />
              <div className="badge"><b>SIP</b><small>Structural Insulated Panel</small></div>
            </div>
            <div className="rv">
              <span className="eyebrow">Nuestra empresa</span>
              <h2 className="h2">Construcción más <em>rápida, firme y eficiente</em></h2>
              <div className="rule" />
              <p className="muted">En Valle Construcciones trabajamos con sistema SIP: paneles compuestos por dos tableros OSB unidos a un núcleo aislante de poliestireno expandido. Así, muros y cubiertas soportan carga y aíslan al mismo tiempo.</p>
              <p className="muted">Acompañamos cada proyecto desde el diseño y el despiece hasta el despacho y el montaje en obra, para que construir sea más simple, limpio y rápido.</p>
              <ul className="checks">
                <li><I.Check />Asesoría directa con un ejecutivo</li>
                <li><I.Check />Despacho rápido y seguro a todo Chile</li>
                <li><I.Check />Viviendas, ampliaciones, segundos pisos, oficinas y cabañas</li>
              </ul>
              <Link className="btn outline" to="/contacto">Conversemos tu proyecto</Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />
      <Valores />
      <CtaBand />
    </>
  )
}
