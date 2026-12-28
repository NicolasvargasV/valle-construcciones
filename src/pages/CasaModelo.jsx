import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { waLink } from '../data.js'
import { lineaPorId } from '../lineas.js'
import { clp, m2txt, plural, useModelos } from '../modelos.js'
import { useTitle } from '../hooks.js'
import * as I from '../icons.jsx'
import NoEncontrada from './NoEncontrada.jsx'

/** Nombre con el número final en rojo: "Clásica 75" → Clásica <em>75</em>. */
function Nombre({ nombre }) {
  const m = nombre.match(/^(.*?)(\s+\d[\w.,]*)$/)
  return m ? <>{m[1]} <em>{m[2].trim()}</em></> : nombre
}

function Visor({ fotos, inicio, alt, onCerrar }) {
  const [i, setI] = useState(inicio)
  const n = fotos.length
  const mover = useCallback((d) => setI((x) => (x + d + n) % n), [n])
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') onCerrar()
      else if (e.key === 'ArrowLeft') mover(-1)
      else if (e.key === 'ArrowRight') mover(1)
    }
    document.addEventListener('keydown', tecla)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', tecla); document.body.style.overflow = prev }
  }, [mover, onCerrar])
  return (
    <div className="vis" role="dialog" aria-modal="true" aria-label="Galería de fotos" onClick={onCerrar}>
      <button type="button" className="vis-x" aria-label="Cerrar" onClick={onCerrar}><I.Close /></button>
      {n > 1 && <button type="button" className="vis-n prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); mover(-1) }}><I.ChevL /></button>}
      <img src={fotos[i]} alt={`${alt}, foto ${i + 1} de ${n}`} onClick={(e) => e.stopPropagation()} />
      {n > 1 && <button type="button" className="vis-n next" aria-label="Foto siguiente" onClick={(e) => { e.stopPropagation(); mover(1) }}><I.ChevR /></button>}
      <span className="vis-c">{i + 1} / {n}</span>
    </div>
  )
}

function Galeria({ m }) {
  const [visor, setVisor] = useState(null)
  const f = m.fotos || []
  if (!f.length) return null
  const chicas = f.slice(1, 3)
  const resto = f.length - 3
  return (
    <>
      <div className={`gal n${Math.min(f.length, 3)}`}>
        <button type="button" className="gal-g" onClick={() => setVisor(0)} aria-label="Ampliar foto principal">
          <img src={f[0]} alt={`${m.nombre}, foto principal`} decoding="async" />
          {m.etiqueta && <span className="mc-tag">{m.etiqueta}</span>}
          <span className="gal-ver"><I.Camara /> Ver las {f.length} fotos</span>
        </button>
        {chicas.map((src, k) => (
          <button type="button" className="gal-c" key={src} onClick={() => setVisor(k + 1)} aria-label={`Ampliar foto ${k + 2}`}>
            <img src={src} alt="" loading="lazy" decoding="async" />
            {k === 1 && resto > 0 && <span className="gal-mas">+{resto}</span>}
          </button>
        ))}
      </div>
      {visor !== null && <Visor fotos={f} inicio={visor} alt={m.nombre} onCerrar={() => setVisor(null)} />}
    </>
  )
}

export default function CasaModelo() {
  const { linea: lid, slug } = useParams()
  const { modelos, cargando } = useModelos()
  const m = modelos.find((x) => x.slug === slug && x.linea === lid)
  const linea = lineaPorId(lid)
  const [extras, setExtras] = useState([])
  useTitle(m ? `${m.nombre} · Casa ${linea?.nombre}` : 'Casas')
  useEffect(() => setExtras([]), [slug])

  const total = useMemo(() => (m ? m.precio + m.adicionales.filter((a) => extras.includes(a.id)).reduce((s, a) => s + a.precio, 0) : 0), [m, extras])

  if (cargando) return <div className="wrap md-carga" aria-busy="true">Cargando…</div>
  if (!m || !linea) return <NoEncontrada />

  const alternar = (id) => setExtras((x) => (x.includes(id) ? x.filter((e) => e !== id) : [...x, id]))
  const elegidos = m.adicionales.filter((a) => extras.includes(a.id))
  const mensaje =
    `Hola, quiero cotizar el modelo ${m.nombre} (${m2txt(m.m2)} m²) de la línea ${linea.nombre}.` +
    (elegidos.length ? ` Con: ${elegidos.map((a) => a.nombre.replace(/^Añadir /, '')).join(', ')}. Total estimado: ${clp(total)}.` : '')
  const datos = [
    [I.Bed, plural(m.dormitorios, 'dormitorio', 'dormitorios')],
    [I.Bath, plural(m.banos, 'baño', 'baños')],
    [I.Area, `${m2txt(m.m2)} m² construidos`],
    [I.Piso, plural(m.pisos, 'piso', 'pisos')],
    ...m.recintos.map((r) => [r.toLowerCase().includes('cocina') ? I.Cocina : I.Acceso, r]),
  ]
  const { sistema } = m

  return (
    <div className="md">
      <div className="wrap">
        <nav className="md-ruta" aria-label="Ruta">
          <Link to="/casas">Casas</Link><span aria-hidden="true">›</span>
          <Link to={`/casas/${linea.id}`}>Casa {linea.nombre}</Link><span aria-hidden="true">›</span>
          <b>{m.nombre}</b>
        </nav>

        <Galeria m={m} />

        <div className="md-cols">
          <div className="md-izq">
            <span className="md-lin">Línea {linea.nombre}</span>
            <div className="md-cab">
              <div><h1><Nombre nombre={m.nombre} /></h1><div className="md-rule" /></div>
              <div className="md-precio"><small>Desde</small><b>{clp(m.precio)}</b><span>Valor referencial</span></div>
            </div>

            <ul className="md-datos">
              {datos.map(([Ic, txt]) => <li key={txt}><Ic />{txt}</li>)}
            </ul>

            {m.descripcion && <p className="md-desc">{m.descripcion}</p>}

            {m.adicionales.length > 0 && (
              <div className="pers">
                <div className="pers-cab"><h2>Personaliza tu modelo</h2><span>Agrega opcionales al valor base</span></div>
                {m.adicionales.map((a) => {
                  const on = extras.includes(a.id)
                  return (
                    <div className={`pers-fila${on ? ' on' : ''}`} key={a.id}>
                      <label>
                        <input type="checkbox" checked={on} onChange={() => alternar(a.id)} />
                        <span className="pers-caja" aria-hidden="true"><I.Check /></span>
                        <span className="pers-txt"><b>{a.nombre}</b>{a.detalle && <small>{a.detalle}</small>}</span>
                      </label>
                      <span className="pers-precio">+ {clp(a.precio)}</span>
                      <button type="button" className="pers-btn" aria-pressed={on} onClick={() => alternar(a.id)}>{on ? 'Añadido' : 'Añadir'}</button>
                    </div>
                  )
                })}
                <div className="pers-total" aria-live="polite">
                  <div><b>Total estimado</b><small>Base {clp(m.precio)}{elegidos.length ? ` + ${plural(elegidos.length, 'opcional', 'opcionales')}` : ' + opcionales'}</small></div>
                  <strong>{clp(total)}</strong>
                </div>
              </div>
            )}

            <div className="md-acc">
              {m.pdf && <a className="md-dl" href={m.pdf} download target="_blank" rel="noopener noreferrer"><I.Descarga /> Descargar ficha de la vivienda</a>}
              <a className="md-cot" href={waLink(mensaje)} target="_blank" rel="noopener noreferrer"><I.Chat /> Cotizar este modelo</a>
              {m.pdf && <p>Ficha en PDF con fotos, plantas, medidas y sistema constructivo.</p>}
            </div>
          </div>

          <aside className="md-der">
            <h2>Características principales</h2>
            <div className="md-rule" />
            {m.superficie.length > 0 && <div className="car"><h3>Superficie</h3>{m.superficie.map((l) => <p key={l}>{l}</p>)}</div>}
            {m.distribucion.length > 0 && <div className="car"><h3>Distribución</h3>{m.distribucion.map((l) => <p key={l}>{l}</p>)}</div>}
            {(sistema.texto || sistema.espesores.length > 0) && (
              <div className="car">
                <h3>Sistema constructivo</h3>
                {sistema.texto && <p>{sistema.texto}</p>}
                {sistema.espesores.length > 0 && (
                  <ul className="md-esp">{sistema.espesores.map((e) => <li key={e.etiqueta + e.valor}><b>{e.valor}</b><small>{e.etiqueta}</small></li>)}</ul>
                )}
              </div>
            )}
            {m.pdf && (
              <div className="ficha">
                <span className="ficha-pdf" aria-hidden="true">PDF</span>
                <div><b>Ficha de la vivienda</b><small>Modelo {m.nombre.replace(/\s+(\d)/, ' $1')} · {m2txt(m.m2)} m²</small></div>
                <a href={m.pdf} download target="_blank" rel="noopener noreferrer">Descargar ↓</a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
