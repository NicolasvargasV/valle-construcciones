import { Link } from 'react-router-dom'
import { useTitle } from '../hooks.js'
import { CtaBand, Marquee, PageHero, SecHead, VideoAuto } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

export default function Nosotros() {
  useTitle('Nosotros')
  return (
    <>
      <PageHero eyebrow="Quiénes somos" titulo="Valle Construcciones"
        texto="Fabricamos paneles SIP en Catemu y los llevamos a cualquier rincón de Chile." />

      <section className="about">
        <div className="wrap">
          <div className="grid">
            <div className="pic rv">
              <img src="/img/obra-equipo.jpg" alt="Equipo de Valle Construcciones montando la cubierta de una casa con paneles SIP" loading="lazy" />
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
      <section className="nos-video">
        <div className="wrap">
          <SecHead center eyebrow="En terreno" titulo="Nuestras obras" resalte="desde el aire"
            texto="Así trabajamos cada proyecto: paneles SIP fabricados y montados por nuestro equipo." />
          <VideoAuto className="nv-video" controles src="/video/nosotros.mp4" poster="/video/nosotros-poster.jpg" label="Video del equipo de Valle Construcciones trabajando en obra" />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
