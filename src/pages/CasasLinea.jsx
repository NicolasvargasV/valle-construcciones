import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EMPRESA, waLink } from '../data.js'
import { LINEAS, lineaPorId } from '../lineas.js'
import { clp, m2txt, plural, useModelos } from '../modelos.js'
import { useTitle } from '../hooks.js'
import * as I from '../icons.jsx'
import NoEncontrada from './NoEncontrada.jsx'

const ICONO_LINEA = { clasica: I.LineaClasica, mediterranea: I.LineaMediterranea, contemporanea: I.LineaContemporanea }

const ORDENES = [
  ['solicitados', 'Más solicitados', (a, b) => a.orden - b.orden || a.id - b.id],
  ['m2-asc', 'Superficie: menor a mayor', (a, b) => a.m2 - b.m2],
  ['m2-desc', 'Superficie: mayor a menor', (a, b) => b.m2 - a.m2],
  ['precio-asc', 'Precio: menor a mayor', (a, b) => a.precio - b.precio],
  ['precio-desc', 'Precio: mayor a menor', (a, b) => b.precio - a.precio],
]

const FILTROS_INICIALES = { desde: null, hasta: null, dorm: 'todos', ban: 'todos', pis: 'todos', pmax: null }

/** Deslizador de dos puntas (rango) o de una (tope). */
function Rango({ min, max, step = 1, valor, onChange, etiqueta }) {
  const doble = Array.isArray(valor)
  const [a, b] = doble ? valor : [min, valor]
  const pct = (v) => (max === min ? 0 : ((v - min) / (max - min)) * 100)
  return (
    <div className="rng">
      <div className="rng-pista"><i style={{ left: `${pct(a)}%`, right: `${100 - pct(b)}%` }} /></div>
      {doble && (
        <input type="range" min={min} max={max} step={step} value={a} aria-label={`${etiqueta}: desde`}
          onChange={(e) => onChange([Math.min(Number(e.target.value), b), b])} />
      )}
      <input type="range" min={min} max={max} step={step} value={b} aria-label={doble ? `${etiqueta}: hasta` : etiqueta}
        onChange={(e) => onChange(doble ? [a, Math.max(Number(e.target.value), a)] : Number(e.target.value))} />
    </div>
  )
}

/** Caja numérica que confirma al salir (así se puede escribir "75" sin saltos). */
function CajaNum({ valor, min, max, onChange, id }) {
  const [borrador, setBorrador] = useState(null)
  const fin = () => {
    if (borrador !== null && borrador !== '') onChange(Math.min(max, Math.max(min, Number(borrador))))
    setBorrador(null)
  }
  return (
    <input id={id} type="number" inputMode="numeric" min={min} max={max} value={borrador ?? valor}
      onChange={(e) => setBorrador(e.target.value)} onBlur={fin} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
  )
}

function Chips({ opciones, valor, onChange, etiqueta }) {
  return (
    <div className="chips" role="group" aria-label={etiqueta}>
      {opciones.map(([v, txt]) => (
        <button type="button" key={v} className={String(valor) === String(v) ? 'on' : ''} aria-pressed={String(valor) === String(v)} onClick={() => onChange(v)}>{txt}</button>
      ))}
    </div>
  )
}

function TarjetaModelo({ m, linea }) {
  const ver = `/casas/${linea.id}/${m.slug}`
  const cotizar = waLink(`Hola, quiero cotizar el modelo ${m.nombre} (${m2txt(m.m2)} m²) de la línea ${linea.nombre}.`)
  return (
    <article className="mc">
      <Link className="mc-foto" to={ver} aria-label={`Ver ${m.nombre}`}>
        {m.fotos?.[0] ? <img src={m.fotos[0]} alt={`${m.nombre}, casa SIP línea ${linea.nombre}`} loading="lazy" decoding="async" /> : <span className="mc-sinfoto" />}
        {m.etiqueta && <span className="mc-tag">{m.etiqueta}</span>}
        <span className="mc-m2">{m2txt(m.m2)} m²</span>
      </Link>
      <div className="mc-bd">
        <div className="mc-info">
          <span className="mc-lin">Línea {linea.nombre}</span>
          <h3><Link to={ver}>{m.nombre}</Link></h3>
          <ul className="mc-ic">
            <li><I.Bed />{m.dormitorios} dorm.</li>
            <li><I.Bath />{plural(m.banos, 'baño', 'baños')}</li>
            <li><I.Piso />{plural(m.pisos, 'piso', 'pisos')}</li>
          </ul>
        </div>
        <div className="mc-pie">
          <div className="mc-pr"><small>Desde</small><b>{clp(m.precio)}</b><span>Valor referencial</span></div>
          <div className="mc-acc">
            <Link className="mc-btn" to={ver}>Ver modelo</Link>
            <a className="mc-btn rojo" href={cotizar} target="_blank" rel="noopener noreferrer">Cotizar</a>
          </div>
        </div>
      </div>
    </article>
  )
}

function Catalogo({ linea }) {
  const { modelos, cargando } = useModelos()
  const [f, setF] = useState(FILTROS_INICIALES)
  const [orden, setOrden] = useState('solicitados')
  const [vista, setVista] = useState('grilla')
  const [panel, setPanel] = useState(false)
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }))

  const deLinea = useMemo(() => modelos.filter((m) => m.linea === linea.id), [modelos, linea.id])
  const lim = useMemo(() => {
    const ms = deLinea.map((m) => m.m2)
    const ps = deLinea.map((m) => m.precio)
    return {
      supMin: Math.min(30, ...ms.map(Math.floor)),
      supMax: Math.max(150, ...ms.map(Math.ceil)),
      pMax: Math.max(20000000, Math.ceil(Math.max(0, ...ps) / 1000000) * 1000000),
    }
  }, [deLinea])

  const desde = f.desde ?? lim.supMin
  const hasta = f.hasta ?? lim.supMax
  const pmax = f.pmax ?? lim.pMax
  const filtrado = f.desde !== null || f.hasta !== null || f.pmax !== null || f.dorm !== 'todos' || f.ban !== 'todos' || f.pis !== 'todos'

  const visibles = useMemo(() => {
    const cmp = ORDENES.find((o) => o[0] === orden)[2]
    return deLinea
      .filter((m) =>
        m.m2 >= desde && m.m2 <= hasta && m.precio <= pmax &&
        (f.dorm === 'todos' || (f.dorm === 4 ? m.dormitorios >= 4 : m.dormitorios === f.dorm)) &&
        (f.ban === 'todos' || (f.ban === 2 ? m.banos >= 2 : m.banos === f.ban)) &&
        (f.pis === 'todos' || m.pisos === f.pis))
      .sort(cmp)
  }, [deLinea, desde, hasta, pmax, f.dorm, f.ban, f.pis, orden])

  const limpiar = () => setF(FILTROS_INICIALES)
  const totalTxt = visibles.length === 1 ? 'modelo encontrado' : 'modelos encontrados'

  return (
    <div className="cat wrap">
      <aside className="cat-fil">
        <button type="button" className="cat-ftoggle" aria-expanded={panel} onClick={() => setPanel((p) => !p)}>
          <I.Sliders /> Filtros {filtrado && <em>activos</em>}
        </button>
        <div className={`cat-fpanel${panel ? ' abierto' : ''}`}>
          <h2 className="cat-ftit"><I.Sliders /> Filtros</h2>
          <div className="cat-fbox">
            <div className="fg">
              <h3>Superficie (m²)</h3>
              <Rango min={lim.supMin} max={lim.supMax} valor={[desde, hasta]} etiqueta="Superficie" onChange={([a, b]) => setF((x) => ({ ...x, desde: a, hasta: b }))} />
              <div className="fg-cajas">
                <label htmlFor="f-desde">Desde<CajaNum id="f-desde" valor={desde} min={lim.supMin} max={hasta} onChange={set('desde')} /></label>
                <label htmlFor="f-hasta">Hasta<CajaNum id="f-hasta" valor={hasta} min={desde} max={lim.supMax} onChange={set('hasta')} /></label>
              </div>
            </div>
            <div className="fg">
              <h3>Dormitorios</h3>
              <Chips etiqueta="Dormitorios" valor={f.dorm} onChange={set('dorm')} opciones={[['todos', 'Todos'], [1, '1'], [2, '2'], [3, '3'], [4, '4+']]} />
            </div>
            <div className="fg">
              <h3>Baños</h3>
              <Chips etiqueta="Baños" valor={f.ban} onChange={set('ban')} opciones={[['todos', 'Todos'], [1, '1'], [2, '2+']]} />
            </div>
            <div className="fg">
              <h3>Pisos</h3>
              <Chips etiqueta="Pisos" valor={f.pis} onChange={set('pis')} opciones={[['todos', 'Todos'], [1, '1 piso'], [2, '2 pisos']]} />
            </div>
            <div className="fg">
              <h3>Precio hasta</h3>
              <Rango min={0} max={lim.pMax} step={100000} valor={pmax} etiqueta="Precio máximo" onChange={set('pmax')} />
              <div className="fg-cajas uno">
                <label>Máximo<output>{clp(pmax)}</output></label>
              </div>
            </div>
            <button type="button" className="cat-limpiar" onClick={limpiar}>Limpiar filtros</button>
          </div>
        </div>

        <div className="cat-ayuda">
          <h3>¿Buscas algo distinto?</h3>
          <p>Adaptamos cada modelo a tu terreno o diseñamos tu casa a medida.</p>
          <Link to="/contacto?producto=Proyecto%20a%20medida">Cotizar proyecto <span aria-hidden="true">→</span></Link>
        </div>
      </aside>

      <div className="cat-res">
        <div className="cat-barra">
          <p className="cat-cuenta" aria-live="polite"><b>{cargando ? '…' : visibles.length}</b> {totalTxt}</p>
          <div className="cat-ctrl">
            <label className="cat-orden">
              <span className="sr">Ordenar por</span>
              <select value={orden} onChange={(e) => setOrden(e.target.value)}>
                {ORDENES.map(([v, txt]) => <option key={v} value={v}>Ordenar por: {txt.toLowerCase()}</option>)}
              </select>
            </label>
            <div className="cat-vista" role="group" aria-label="Vista">
              <button type="button" className={vista === 'grilla' ? 'on' : ''} aria-pressed={vista === 'grilla'} aria-label="Ver en grilla" onClick={() => setVista('grilla')}><I.Grilla /></button>
              <button type="button" className={vista === 'lista' ? 'on' : ''} aria-pressed={vista === 'lista'} aria-label="Ver en lista" onClick={() => setVista('lista')}><I.Lista /></button>
            </div>
          </div>
        </div>

        {!cargando && deLinea.length === 0 ? (
          <div className="cat-vacio">
            <h3>Pronto, nuevos modelos</h3>
            <p>Estamos preparando los modelos de la línea {linea.nombre}. Cuéntanos qué necesitas y te asesoramos.</p>
            <a className="btn" href={waLink(`Hola, me interesa la línea ${linea.nombre}.`)} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
          </div>
        ) : !cargando && visibles.length === 0 ? (
          <div className="cat-vacio">
            <h3>Ningún modelo coincide</h3>
            <p>Prueba ampliando los filtros o llámanos al {EMPRESA.telefono}.</p>
            <button type="button" className="btn" onClick={limpiar}>Limpiar filtros</button>
          </div>
        ) : (
          <div className={`cat-grid ${vista}`}>
            {visibles.map((m) => <TarjetaModelo key={m.id} m={m} linea={linea} />)}
          </div>
        )}

        <p className="cat-nota">* Valores referenciales. El valor final depende del terreno y de las terminaciones elegidas.</p>
      </div>
    </div>
  )
}

export default function CasasLinea() {
  const { linea: id } = useParams()
  const linea = lineaPorId(id)
  useTitle(linea ? `Modelos Casa ${linea.nombre}` : 'Casas')
  if (!linea) return <NoEncontrada />

  return (
    <>
      <section className="lh" style={{ backgroundImage: `url(${linea.img})`, backgroundPosition: linea.pos }}>
        <div className="wrap">
          <nav className="lh-ruta" aria-label="Ruta"><Link to="/casas">Casas</Link><span aria-hidden="true">›</span><b>Casa {linea.nombre}</b></nav>
          <h1>{linea.titulo[0]} <em>{linea.titulo[1]}</em></h1>
          <div className="lh-rule" />
        </div>
      </section>

      <div className="lt">
        <div className="wrap">
          <h2>Elige tu línea</h2>
          <ul>
            {LINEAS.map((l) => {
              const Icono = ICONO_LINEA[l.id]
              return (
                <li key={l.id}>
                  <Link to={`/casas/${l.id}`} className={l.id === linea.id ? 'on' : ''} aria-current={l.id === linea.id ? 'page' : undefined}>
                    <Icono /><span>{l.nombre}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <Catalogo key={linea.id} linea={linea} />
    </>
  )
}
