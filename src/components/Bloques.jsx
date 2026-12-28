import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EMPRESA, FABRICA, mapaEmbed, mapaRuta, mapaVer, waLink } from '../data.js'
import * as I from '../icons.jsx'

export function SecHead({ eyebrow, titulo, resalte, texto, center, dark }) {
  return (
    <div className={`sec-head rv${center ? ' center' : ''}${dark ? ' dark' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{titulo} {resalte && <em>{resalte}</em>}</h2>
      <div className="rule" />
      {texto && <p>{texto}</p>}
    </div>
  )
}

// lado: la foto ocupa solo la mitad derecha (para fotos chicas que se verían borrosas a todo el ancho).
export function PageHero({ eyebrow, titulo, texto, img = '/img/obra.jpg', grande, lado, pos }) {
  const fondo = { backgroundImage: `url(${img})`, ...(pos && { backgroundPosition: pos }) }
  return (
    <section className={`phero${grande ? ' grande' : ''}${lado ? ' lado' : ''}`} style={lado ? undefined : fondo}>
      {lado && <div className="phero-foto" style={fondo} />}
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{titulo}</h1>
        {texto && <p>{texto}</p>}
      </div>
    </section>
  )
}

export function ContactBar() {
  return (
    <div className="cbar">
      <div className="wrap">
        <div className="citems">
          <div className="ci">
            <span className="cic"><I.Truck /></span>
            <div><b>Envíos rápidos y seguros</b><small>a todo Chile</small></div>
          </div>
          <div className="ci">
            <span className="cic"><I.Clock /></span>
            <div><b>Horario de atención</b><small>{EMPRESA.horario}</small></div>
          </div>
          <a className="ci" href={`mailto:${EMPRESA.email}`}>
            <span className="cic"><I.Mail /></span>
            <div><b>Escríbenos</b><small>{EMPRESA.email}</small></div>
          </a>
        </div>
        <div className="cacts">
          <a className="btn wa" href={waLink()} target="_blank" rel="noopener noreferrer"><I.WhatsApp /> Escríbenos ahora</a>
          <a className="btn outline dark" href={`tel:${EMPRESA.telefonoLink}`}><I.Phone /> Llamar</a>
        </div>
      </div>
    </div>
  )
}

export function CtaBand() {
  return (
    <div className="cta">
      <div className="wrap">
        <div>
          <h2>¿Listo para construir con SIP?</h2>
          <p>Cotiza sin costo y recibe el asesoramiento de un ejecutivo</p>
        </div>
        <Link className="btn ghost" to="/contacto">Solicitar cotización <I.Arrow /></Link>
      </div>
    </div>
  )
}

export function Marquee({ haciaGris = false }) {
  const items = ['Paneles SIP', 'Despacho a todo Chile', 'Aislación térmica', 'Montaje rápido', 'OSB + EPS', 'Valle Construcciones']
  const fila = <span>{items.map((t) => <i key={t}>{t}</i>)}</span>
  return (
    <div className={`mq-wrap${haciaGris ? ' to-gray' : ''}`} aria-hidden="true">
      <div className="marquee"><div className="mtrack">{fila}{fila}</div></div>
    </div>
  )
}

export function PanelCard({ p }) {
  return (
    <Link to={`/paneles#${p.id}`} className="pcard rv">
      <div className="top">
        <img className="ph" src={p.img} alt={p.nombre} loading="lazy" />
        <span className="tag">{p.tag}</span>
      </div>
      <div className="bd">
        <h3>{p.nombre}</h3>
        <p>{p.corto}</p>
        <span className="more">Ver detalle <I.Arrow /></span>
      </div>
    </Link>
  )
}

const CASA_SVG = {
  clasica: (
    <>
      <rect width="400" height="200" fill="#3a3a3a" /><path d="M0 150h400v50H0z" fill="#2e2e2e" />
      <path d="M90 150V95l110-55 110 55v55z" fill="#4a4a4a" />
      <path d="M70 95l130-62 130 62" fill="none" stroke="var(--red-l)" strokeWidth="4" />
      <rect x="130" y="110" width="30" height="40" fill="#1f1f1f" /><rect x="240" y="110" width="30" height="30" fill="#6a6a6a" /><rect x="185" y="118" width="34" height="32" fill="#1f1f1f" />
    </>
  ),
  mediterranea: (
    <>
      <rect width="400" height="200" fill="#333" /><path d="M0 155h400v45H0z" fill="#282828" />
      <rect x="80" y="70" width="240" height="85" fill="#484848" /><path d="M80 70h240l-20-20H100z" fill="#5a5a5a" />
      <rect x="110" y="90" width="40" height="40" fill="#1f1f1f" /><rect x="250" y="90" width="40" height="40" fill="#1f1f1f" /><rect x="185" y="105" width="34" height="50" fill="#111" />
      <path d="M80 155V70" stroke="var(--red-l)" strokeWidth="4" />
    </>
  ),
  tiny: (
    <>
      <rect width="400" height="200" fill="#363636" /><path d="M0 158h400v42H0z" fill="#2a2a2a" />
      <path d="M120 158V92l80-46 80 46v66z" fill="#474747" />
      <path d="M120 92l80-48 80 48" fill="none" stroke="var(--red-l)" strokeWidth="4" />
      <rect x="150" y="112" width="26" height="46" fill="#161616" /><rect x="224" y="112" width="26" height="30" fill="#6a6a6a" />
    </>
  ),
}

export function CasaCard({ c, children }) {
  return (
    <div className="hcard rv">
      <div className="top">
        {c.img
          ? <img className="sc" src={c.img} alt={c.alt || c.nombre} loading="lazy" decoding="async" width="900" height="640" />
          : <svg className="sc" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{CASA_SVG[c.variante]}</svg>}
        <span className="m2">{c.m2}</span>
      </div>
      <div className="bd">
        <h3>{c.nombre}</h3>
        <p>{c.desc}</p>
        {children}
      </div>
    </div>
  )
}

export function Anatomia() {
  return (
    <section className="build">
      <div className="wrap">
        <SecHead center eyebrow="Así se arma" titulo="Anatomía de un" resalte="panel SIP"
          texto="Dos tableros estructurales de OSB y un núcleo aislante de EPS unidos en una sola pieza: estructura y aislación trabajando juntas." />
        <div className="bgrid">
          <div className="panel3d rv" aria-hidden="true">
            <div className="layer l-top"><span className="ltag">OSB exterior</span></div>
            <div className="layer l-core"><span className="ltag">Núcleo aislante EPS</span></div>
            <div className="layer l-bot"><span className="ltag">OSB interior</span></div>
          </div>
          <ol className="steps rv">
            <li><span className="n">1</span><h3>Diseño y despiece</h3><p>Definimos los paneles según los planos de tu proyecto para optimizar cada corte.</p></li>
            <li><span className="n">2</span><h3>Fabricación del panel</h3><p>Prensamos las caras de OSB al núcleo de EPS para obtener una pieza rígida y liviana.</p></li>
            <li><span className="n">3</span><h3>Despacho a tu obra</h3><p>Enviamos los paneles de forma rápida y segura a todo Chile, listos para instalar.</p></li>
            <li><span className="n">4</span><h3>Montaje en seco</h3><p>Se arman en obra sin húmedos, acortando los plazos frente a la construcción tradicional.</p></li>
          </ol>
        </div>
      </div>
    </section>
  )
}

// Tarjeta oscura "Datos de contacto": se usa en Contacto y en la sección de la fábrica del inicio.
export function DatosContacto({ ubicacion = `${EMPRESA.ciudad} · Despacho a todo el país`, contactar }) {
  return (
    <div className="cdatos">
      <h3>Datos de contacto</h3>
      <a className="row" href={`tel:${EMPRESA.telefonoLink}`}><div className="ic"><I.Phone /></div><div><b>Teléfono / WhatsApp</b><span>{EMPRESA.telefono}</span></div></a>
      <a className="row" href={`mailto:${EMPRESA.email}`}><div className="ic"><I.Mail /></div><div><b>Email</b><span>{EMPRESA.email}</span></div></a>
      <div className="row"><div className="ic"><I.Pin /></div><div><b>Ubicación</b><span>{ubicacion}</span></div></div>
      <div className="row"><div className="ic"><I.Clock /></div><div><b>Horario</b><span>{EMPRESA.horario}</span></div></div>
      {contactar ? (
        <div className="acts">
          <a className="btn outline dark" href={mapaRuta()} target="_blank" rel="noopener noreferrer"><I.Pin /> Cómo llegar</a>
          <Link className="btn" to="/contacto">Contáctanos <I.Arrow /></Link>
        </div>
      ) : (
        <a className="btn outline dark block" href={mapaRuta()} target="_blank" rel="noopener noreferrer"><I.Pin /> Cómo llegar</a>
      )}
    </div>
  )
}

export function Ubicacion() {
  return (
    <section className="ubic">
      <div className="wrap">
        <SecHead center eyebrow="Visítanos" titulo="Nuestra" resalte="fábrica"
          texto="Fabricamos nuestros paneles SIP en Chagres, Catemu. Ven a conocerlos y a cotizar tu proyecto en persona." />

        <div className="ubic-top rv">
          <DatosContacto contactar ubicacion={FABRICA.direccion.join(', ')} />
          <div className="ubic-mapa">
            <iframe title="Mapa de la fábrica" src={mapaEmbed()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="ubic-ampliar" href={mapaVer()} target="_blank" rel="noopener noreferrer">Ampliar mapa <I.Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
// Video que se descarga y reproduce (sin sonido, en bucle) solo cuando se acerca a la pantalla.
// Mientras no carga muestra `poster`. Con controles, el visitante puede pausarlo. `inicio`: segundo desde el que parte (y vuelve en el bucle).
export function VideoAuto({ src, poster, label, className = '', controles = false, inicio = 0 }) {
  const ref = useRef(null)
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const v = ref.current
    if (!v || quieto) return
    // Empieza a descargar un poco antes de que el video entre en pantalla.
    const cerca = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.preload = 'auto'; cerca.disconnect() }
    }, { rootMargin: '400px 0px' })
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.25 })
    cerca.observe(v)
    io.observe(v)
    return () => { cerca.disconnect(); io.disconnect() }
  }, [quieto])
  return (
    <figure className={`${className} rv`}>
      <video ref={ref} src={inicio ? `${src}#t=${inicio}` : src} poster={poster} muted loop={!inicio} playsInline preload={quieto ? 'metadata' : 'none'} controls={quieto || controles} aria-label={label}
        onEnded={inicio ? (e) => { e.currentTarget.currentTime = inicio; e.currentTarget.play().catch(() => {}) } : undefined} />
    </figure>
  )
}

// Títulos en mayúsculas: las medidas ("11,1 mm", "2x3") conservan sus minúsculas.
export function Medidas({ children }) {
  return String(children).split(/(\d+(?:,\d+)?\s?mm|\dx\d)/).map((t, k) => (k % 2 ? <span className="nt" key={k}>{t}</span> : t))
}
