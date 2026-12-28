import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { EMPRESA, FABRICA, mapaVer, waLink } from '../data.js'
import { usePageEffects } from '../hooks.js'
import * as I from '../icons.jsx'

const MENU = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/paneles', label: 'Paneles SIP' },
  { to: '/casas', label: 'Casas' },
  { to: '/contacto', label: 'Contacto' },
]

function Redes() {
  return (
    <>
      <a href={EMPRESA.redes.facebook} aria-label="Facebook"><I.Facebook /></a>
      <a href={EMPRESA.redes.linkedin} aria-label="LinkedIn"><I.LinkedIn /></a>
      <a href={EMPRESA.redes.instagram} aria-label="Instagram"><I.Instagram /></a>
    </>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  usePageEffects()
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>

      <div className="util">
        <div className="wrap">
          <div className="soc"><Redes /></div>
          <div className="info">
            <a href={mapaVer()} target="_blank" rel="noopener noreferrer"><I.Pin /><b>FÁBRICA:</b> {FABRICA.lugar}</a>
            <span className="sep">|</span>
            <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
            <span className="sep">|</span>
            <span>DESPACHO A TODO CHILE</span>
          </div>
        </div>
      </div>

      <header className="head">
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Valle Construcciones, inicio">
            <img className="brand" src="/img/logo.png" alt="Valle Construcciones" width="200" height="54" />
          </Link>
          <div className="hcta">
            <div className="ph">
              <small>Cotiza con un ejecutivo</small>
              <a href={`tel:${EMPRESA.telefonoLink}`}><b>{EMPRESA.telefono}</b></a>
            </div>
            <Link className="btn" to="/contacto">Cotizar ahora</Link>
          </div>
        </div>
      </header>

      <nav className="nav" aria-label="Principal">
        <div className="wrap">
          <button
            className="burger"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <I.Close /> : <I.Burger />}
          </button>
          <ul className={open ? 'open' : ''}>
            {MENU.map((m) => (
              <li key={m.to}>
                <NavLink to={m.to} end={m.end}>{m.label}</NavLink>
              </li>
            ))}
          </ul>
          <Link to="/casas/clasica" className="casas-tag"><I.House /><span>Casas con Paneles SIP</span></Link>
        </div>
      </nav>

      <main id="contenido">
        <Outlet />
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="grid">
            <div>
              <img className="brand" src="/img/logo-blanco-h.png" alt="Valle Construcciones" width="170" height="46" />
              <p>Paneles SIP estructurales aislantes con despacho rápido y seguro a todo Chile. Estructura y aislación en una sola pieza.</p>
              <div className="soc"><Redes /></div>
            </div>
            <div>
              <h4>Navegación</h4>
              <ul>
                {MENU.map((m) => <li key={m.to}><Link to={m.to}>{m.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h4>Productos</h4>
              <ul>
                <li><Link to="/paneles">Panel OSB · OSB</Link></li>
                <li><Link to="/paneles">Panel Smart</Link></li>
                <li><Link to="/paneles">Panel Ranurado</Link></li>
                <li><Link to="/paneles">Panel TechShield</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contacto</h4>
              <ul>
                <li><a href={`tel:${EMPRESA.telefonoLink}`}>Catemu: {EMPRESA.telefono}</a></li>
                <li><a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a></li>
                <li>Despacho a todo Chile</li>
                <li>{EMPRESA.ciudad}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bar">
          <div className="wrap">
            <span>© {new Date().getFullYear()} Valle Construcciones · Paneles SIP Aislantes Estructurales</span>
            <span>valleconstrucciones.cl</span>
          </div>
        </div>
      </footer>

      <a className="wafloat" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" title="Escríbenos por WhatsApp">
        <I.WhatsApp />
        <span>WhatsApp<small>Cotiza ahora</small></span>
      </a>
    </>
  )
}
