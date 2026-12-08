import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CASAS, ESPESORES, PANELES, waLink } from '../data.js'
import { useTitle } from '../hooks.js'
import { CasaCard, ContactBar, Marquee, Medidas, Ubicacion, PanelCard, SecHead } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

const SLIDES = [
  { h: 'Estructura y aislación en una sola pieza', l: ['Muros y cubiertas que soportan y aíslan.', 'Obra en seco, limpia y veloz.'], img: '/img/hero.jpg', pos: 'center 48%', alt: 'Casa SIP de fachada negra en obra' },
  { h: 'Permite todo tipo de diseño arquitectónico', l: ['Limpia y rápida instalación.', 'Eficiente desempeño en aislación térmica.'], img: '/img/casa-negra.webp', sm: '/img/casa-negra-sm.webp', pos: 'center 50%', alt: 'Casa SIP terminada con revestimiento gris oscuro' },
  { h: 'Tu casa SIP, lista para habitar', l: ['Modelos llave en mano.', 'Confort térmico todo el año.'], img: '/img/casa-blanca.webp', sm: '/img/casa-blanca-sm.webp', pos: 'center 35%', alt: 'Casa SIP blanca terminada' },
]

export const VALORES = [
  { ic: <I.Sun />, b: 'Eficiente', h: 'confort todo el año', p: 'El núcleo aislante mantiene la temperatura estable: menos frío en invierno, menos calor en verano.' },
  { ic: <I.Bolt />, b: 'Rápido', h: 'montaje', p: 'Los paneles llegan listos para instalar y la casa se arma en un par de semanas.' },
  { ic: <I.Shield />, b: 'Firme', h: 'estructura y aislación', p: 'Cada panel soporta carga y aísla a la vez: una construcción liviana y resistente.' },
  { ic: <I.Plan />, b: 'Versátil', h: 'se adapta a tu diseño', p: 'Casas, ampliaciones, segundos pisos, oficinas y cabañas.' },
]

// Carrusel de espesores: 3 tarjetas a la vista (2 en tablet, 1 en celular) y flechas para avanzar.
function porVista() {
  if (window.matchMedia('(max-width: 640px)').matches) return 1
  if (window.matchMedia('(max-width: 960px)').matches) return 2
  return 3
}

function Espesores() {
  const [n, setN] = useState(porVista)
  const [i, setI] = useState(0)
  const [x0, setX0] = useState(null)
  const max = ESPESORES.length - n
  useEffect(() => {
    const f = () => setN(porVista())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  useEffect(() => { if (i > max) setI(max) }, [i, max])
  const ir = (d) => setI((v) => Math.min(max, Math.max(0, v + d)))
  return (
    <section className="esp">
      <div className="wrap">
        <div className="esp-caja">
        <div className="esp-head">
          <SecHead eyebrow="Elige tu panel" titulo="Espesores" resalte="disponibles"
            texto="Precios por panel, IVA incluido. Estructura de pino dimensionado según el espesor." />
          <div className="esp-nav">
            <button type="button" onClick={() => ir(-1)} disabled={i === 0} aria-label="Ver espesores anteriores"><I.ChevL /></button>
            <button type="button" onClick={() => ir(1)} disabled={i >= max} aria-label="Ver más espesores"><I.ChevR /></button>
          </div>
        </div>
        <div className="esp-vista rv"
          onTouchStart={(e) => setX0(e.touches[0].clientX)}
          onTouchEnd={(e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) ir(d < 0 ? 1 : -1); setX0(null) }}>
          <ul className="esp-pista" style={{ '--n': n, '--i': i }}>
            {ESPESORES.map((e, k) => (
              <li className="esp-card" key={e.id} aria-hidden={k < i || k >= i + n}>
                <div className="esp-vis">
                  <img src="/img/panel-sip-valle.jpg" alt={`${e.nombre} para pino ${e.palo}`} loading="lazy" width="720" height="747" />
                </div>
                <div className="esp-bd">
                  <h3><Medidas>{e.nombre}</Medidas></h3>
                  <span className="esp-spec">Pino {e.palo} · {e.mm} mm</span>
                  <p className="esp-precio"><b>{e.precio}</b> IVA inc.</p>
                  <a href={waLink(`Hola, quiero cotizar el ${e.nombre} para pino ${e.palo} (${e.precio} IVA inc.). ¿Me pueden dar más información?`)} target="_blank" rel="noopener noreferrer" tabIndex={k < i || k >= i + n ? -1 : undefined}>Cotizar <I.Arrow /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="esp-dots" aria-hidden="true">
          {Array.from({ length: max + 1 }, (_, k) => <button type="button" tabIndex={-1} key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
        </div>
        </div>
      </div>
    </section>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  useEffect(() => {
    if (pausa) return
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [pausa, i])
  const go = (n) => setI((n + SLIDES.length) % SLIDES.length)
  const s = SLIDES[i]

  return (
    <section className="hero" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <div className="bg">
        {SLIDES.map((sl, n) => (
          <img
            key={sl.img}
            className={n === i ? 'on' : ''}
            src={sl.img}
            srcSet={sl.sm ? `${sl.sm} 960w, ${sl.img} 1920w` : undefined}
            sizes="100vw"
            alt={n === i ? sl.alt : ''}
            style={{ objectPosition: sl.pos }}
            fetchPriority={n === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>
      <div className="wrap">
        <div className="slide" key={i}>
          <h1>{s.h}</h1>
          <div className="lead">{s.l.map((t) => <span key={t}>{t}</span>)}</div>
          <Link className="btn ghost" to="/casas">Ver casas <I.Arrow /></Link>
        </div>
      </div>
      <div className="arrows">
        <button className="prev" aria-label="Anterior" onClick={() => go(i - 1)}><I.ChevL /></button>
        <button className="next" aria-label="Siguiente" onClick={() => go(i + 1)}><I.ChevR /></button>
      </div>
      <div className="dots">
        {SLIDES.map((_, n) => (
          <button key={n} className={n === i ? 'on' : ''} aria-label={`Ir a diapositiva ${n + 1}`} onClick={() => go(n)} />
        ))}
      </div>
    </section>
  )
}

export function Valores() {
  return (
    <section className="feat">
      <div className="wrap">
        <SecHead center eyebrow="Por qué elegir SIP" titulo="Cuatro razones para" resalte="construir con SIP" />
        <div className="vals">
          {VALORES.map((v) => (
            <div className="card val rv" key={v.b}>
              <div className="ic">{v.ic}</div>
              <b>{v.b}</b>
              <h3>{v.h}</h3>
              <p>{v.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Inicio() {
  useTitle()
  return (
    <>
      <Hero />
      <ContactBar />

      <section className="casas">
        <div className="wrap">
          <SecHead center dark eyebrow="Modelos" titulo="Casas con" resalte="paneles SIP"
            texto="Viviendas llave en mano diseñadas y construidas con sistema SIP, listas para habitar." />
          <div className="grid">{CASAS.map((c) => <CasaCard key={c.nombre} c={c} />)}</div>
          <div className="center-cta rv"><Link className="btn" to="/casas">Ver modelos de casas</Link></div>
        </div>
      </section>

      <section className="about">
        <div className="wrap">
          <div className="grid">
            <div className="pic rv">
              <img src="/img/obra.jpg" alt="Casa en construcción con paneles SIP" loading="lazy" />
              <div className="badge"><b>SIP</b><small>Structural Insulated Panel</small></div>
            </div>
            <div className="rv">
              <span className="eyebrow">Quiénes somos</span>
              <h2 className="h2">Construcción más <em>rápida, firme y eficiente</em></h2>
              <div className="rule" />
              <p className="muted">El panel SIP es un sistema estructural compuesto por dos tableros OSB unidos a un núcleo aislante de poliestireno expandido. Muros y cubiertas que soportan carga y aíslan al mismo tiempo, con montaje en seco y tiempos de obra mucho menores que la construcción tradicional.</p>
              <ul className="checks">
                <li><I.Check />Aislación térmica y acústica superior</li>
                <li><I.Check />Montaje en seco, limpio y de obra rápida</li>
                <li><I.Check />Compatible con cualquier terminación</li>
              </ul>
              <Link className="btn outline" to="/nosotros">Conoce más de nosotros</Link>
            </div>
          </div>
        </div>
      </section>

      <Espesores />

      <Valores />

      <section className="pan">
        <div className="wrap">
          <SecHead eyebrow="Línea de productos" titulo="Nuestros" resalte="paneles SIP"
            texto="Distintas caras y terminaciones para muros, tabiques y cubiertas, según la necesidad de cada proyecto." />
          <div className="grid">{PANELES.map((p) => <PanelCard key={p.id} p={p} />)}</div>
        </div>
      </section>


      <Marquee />


      <Ubicacion />
    </>
  )
}
