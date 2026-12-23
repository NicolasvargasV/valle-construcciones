import { useCallback, useEffect, useState } from 'react'
import { LINEAS } from '../../lineas.js'
import { clp } from '../../modelos.js'
import './admin.css'

/* ---------- utilidades ---------- */
class ErrorApi extends Error {
  constructor(status, message) { super(message); this.status = status }
}
async function api(ruta, { method = 'GET', cuerpo, form } = {}) {
  const r = await fetch(ruta, {
    method,
    credentials: 'same-origin',
    ...(cuerpo !== undefined && { headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo) }),
    ...(form && { body: form }),
  })
  const tipo = r.headers.get('content-type') || ''
  const datos = tipo.includes('json') ? await r.json() : null
  if (!r.ok) throw new ErrorApi(r.status, datos?.error || 'No se pudo conectar con el servidor. Si estás en desarrollo, inicia `npm run dev:api`.')
  return datos
}

/** Reduce fotos pesadas (de celular o cámara) a WebP de máx. 1800 px antes de subirlas. */
async function optimizar(archivo) {
  if (!archivo.type.startsWith('image/') || archivo.type === 'image/svg+xml') return archivo
  try {
    const bmp = await createImageBitmap(archivo)
    const k = Math.min(1, 1800 / Math.max(bmp.width, bmp.height))
    const c = document.createElement('canvas')
    c.width = Math.round(bmp.width * k)
    c.height = Math.round(bmp.height * k)
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.82))
    return blob && blob.size < archivo.size ? new File([blob], archivo.name.replace(/\.\w+$/, '') + '.webp', { type: 'image/webp' }) : archivo
  } catch {
    return archivo
  }
}
async function subir(archivo) {
  const f = await optimizar(archivo)
  const form = new FormData()
  form.append('archivo', f)
  return (await api('/api/admin/upload', { method: 'POST', form })).url
}

const VACIO = {
  linea: 'clasica', nombre: '', slug: '', m2: '', dormitorios: 3, banos: 1, pisos: 1, precio: '', etiqueta: '', orden: 100, publicado: true,
  descripcion: '', recintos: [], fotos: [], pdf: '', adicionales: [], superficie: [], distribucion: [],
  sistema: { texto: '', espesores: [] },
}
const aTexto = (l) => (l || []).join('\n')
const aLineas = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean)

/* ---------- acceso ---------- */
function Acceso({ onEntrar, configurado }) {
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [espera, setEspera] = useState(false)
  const enviar = async (e) => {
    e.preventDefault()
    setEspera(true); setError('')
    try { await api('/api/auth', { method: 'POST', cuerpo: { clave } }); onEntrar() }
    catch (err) { setError(err.message) }
    setEspera(false)
  }
  return (
    <div className="ad-login">
      <form onSubmit={enviar}>
        <img src="/img/logo.png" alt="Valle Construcciones" width="190" height="52" />
        <h1>Administrar modelos</h1>
        {configurado === false && <p className="ad-aviso">El panel aún no tiene clave configurada en el servidor (ADMIN_PASSWORD y SESSION_SECRET).</p>}
        <label>Clave de acceso
          <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="current-password" autoFocus required />
        </label>
        {error && <p className="ad-error" role="alert">{error}</p>}
        <button className="ad-btn rojo" disabled={espera}>{espera ? 'Entrando…' : 'Entrar'}</button>
        <a href="/" className="ad-volver">← Volver al sitio</a>
      </form>
    </div>
  )
}

/* ---------- lista ---------- */
function Lista({ modelos, onNuevo, onEditar, onCambio, onSalir, aviso }) {
  const [error, setError] = useState('')
  const alternar = async (m) => {
    setError('')
    try { await api(`/api/admin/modelos/${m.id}`, { method: 'PUT', cuerpo: { ...m, publicado: !m.publicado } }); onCambio() }
    catch (e) { setError(e.message) }
  }
  const borrar = async (m) => {
    if (!window.confirm(`¿Eliminar "${m.nombre}"? Se borrarán también sus fotos y su PDF. No se puede deshacer.`)) return
    setError('')
    try { await api(`/api/admin/modelos/${m.id}`, { method: 'DELETE' }); onCambio() }
    catch (e) { setError(e.message) }
  }
  return (
    <>
      <header className="ad-top">
        <div><h1>Modelos de casas</h1><p>Lo que publiques aquí aparece al instante en <a href="/casas/clasica" target="_blank" rel="noreferrer">/casas</a>.</p></div>
        <div className="ad-top-acc">
          <button className="ad-btn rojo" onClick={onNuevo}>+ Nuevo modelo</button>
          <button className="ad-btn" onClick={onSalir}>Cerrar sesión</button>
        </div>
      </header>
      {aviso && <p className="ad-ok" role="status">{aviso}</p>}
      {error && <p className="ad-error" role="alert">{error}</p>}
      {modelos.length === 0 ? (
        <div className="ad-vacio"><p>Aún no hay modelos. Crea el primero con “Nuevo modelo”.</p></div>
      ) : (
        <div className="ad-tabla">
          <table>
            <thead><tr><th></th><th>Modelo</th><th>Línea</th><th>m²</th><th>Desde</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {modelos.map((m) => (
                <tr key={m.id}>
                  <td className="ad-th">{m.fotos[0] ? <img src={m.fotos[0]} alt="" /> : <span />}</td>
                  <td><b>{m.nombre}</b><small>/casas/{m.linea}/{m.slug}</small></td>
                  <td>{LINEAS.find((l) => l.id === m.linea)?.nombre}</td>
                  <td>{m.m2}</td>
                  <td>{clp(m.precio)}</td>
                  <td><button className={`ad-pill ${m.publicado ? 'on' : ''}`} onClick={() => alternar(m)} title="Cambiar estado">{m.publicado ? 'Publicado' : 'Oculto'}</button></td>
                  <td>
                    <div className="ad-fila-acc">
                      <button className="ad-btn" onClick={() => onEditar(m)}>Editar</button>
                      <a className="ad-btn" href={`/casas/${m.linea}/${m.slug}`} target="_blank" rel="noreferrer">Ver</a>
                      <button className="ad-btn peligro" onClick={() => borrar(m)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

/* ---------- editor ---------- */
function Campo({ etiqueta, ayuda, children, ancho }) {
  return <label className={`ad-campo${ancho ? ' ancho' : ''}`}><span>{etiqueta}</span>{children}{ayuda && <small>{ayuda}</small>}</label>
}

function Editor({ inicial, onGuardado, onCancelar }) {
  const [m, setM] = useState(() => ({ ...VACIO, ...inicial, sistema: { texto: '', espesores: [], ...inicial?.sistema } }))
  const [recintos, setRecintos] = useState(aTexto(inicial?.recintos))
  const [sup, setSup] = useState(aTexto(inicial?.superficie))
  const [dist, setDist] = useState(aTexto(inicial?.distribucion))
  const [error, setError] = useState('')
  const [subiendo, setSubiendo] = useState(0)
  const [guardando, setGuardando] = useState(false)
  const set = (k) => (e) => setM((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const nuevo = !inicial?.id

  const subirFotos = async (files) => {
    setError('')
    for (const f of files) {
      setSubiendo((n) => n + 1)
      try { const url = await subir(f); setM((x) => ({ ...x, fotos: [...x.fotos, url] })) }
      catch (e) { setError(`${f.name}: ${e.message}`) }
      setSubiendo((n) => n - 1)
    }
  }
  const subirPdf = async (f) => {
    setError(''); setSubiendo((n) => n + 1)
    try { const url = await subir(f); setM((x) => ({ ...x, pdf: url })) } catch (e) { setError(e.message) }
    setSubiendo((n) => n - 1)
  }
  const mover = (i, d) => setM((x) => {
    const f = [...x.fotos]; const j = i + d
    if (j < 0 || j >= f.length) return x
    ;[f[i], f[j]] = [f[j], f[i]]
    return { ...x, fotos: f }
  })
  const lista = (k) => ({
    cambiar: (i, campo, v) => setM((x) => ({ ...x, [k]: x[k].map((a, n) => (n === i ? { ...a, [campo]: v } : a)) })),
    quitar: (i) => setM((x) => ({ ...x, [k]: x[k].filter((_, n) => n !== i) })),
  })
  const ad = lista('adicionales')
  const setEsp = (i, campo, v) => setM((x) => ({ ...x, sistema: { ...x.sistema, espesores: x.sistema.espesores.map((e, n) => (n === i ? { ...e, [campo]: v } : e)) } }))

  const guardar = async (e) => {
    e.preventDefault()
    if (subiendo) { setError('Espera a que terminen de subir los archivos.'); return }
    setGuardando(true); setError('')
    const cuerpo = { ...m, recintos: aLineas(recintos), superficie: aLineas(sup), distribucion: aLineas(dist) }
    try {
      if (nuevo) await api('/api/admin/modelos', { method: 'POST', cuerpo })
      else await api(`/api/admin/modelos/${m.id}`, { method: 'PUT', cuerpo })
      onGuardado(`“${m.nombre}” guardado.`)
    } catch (err) { setError(err.message); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    setGuardando(false)
  }

  return (
    <form onSubmit={guardar} className="ad-form">
      <header className="ad-top">
        <div><h1>{nuevo ? 'Nuevo modelo' : `Editar ${inicial.nombre}`}</h1></div>
        <div className="ad-top-acc">
          <button type="button" className="ad-btn" onClick={onCancelar}>Cancelar</button>
          <button className="ad-btn rojo" disabled={guardando || subiendo > 0}>{guardando ? 'Guardando…' : 'Guardar modelo'}</button>
        </div>
      </header>
      {error && <p className="ad-error" role="alert">{error}</p>}

      <fieldset>
        <legend>Datos principales</legend>
        <div className="ad-grid">
          <Campo etiqueta="Línea"><select value={m.linea} onChange={set('linea')}>{LINEAS.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></Campo>
          <Campo etiqueta="Nombre" ayuda="Ej: Clásica 75. El número final se muestra en rojo."><input value={m.nombre} onChange={set('nombre')} required maxLength={80} /></Campo>
          <Campo etiqueta="Superficie (m²)"><input type="number" step="0.1" min="0" value={m.m2} onChange={set('m2')} required /></Campo>
          <Campo etiqueta="Precio “Desde” (CLP)" ayuda={m.precio ? clp(m.precio) : 'Valor referencial'}><input type="number" step="1000" min="0" value={m.precio} onChange={set('precio')} required /></Campo>
          <Campo etiqueta="Dormitorios"><input type="number" min="0" max="20" value={m.dormitorios} onChange={set('dormitorios')} /></Campo>
          <Campo etiqueta="Baños"><input type="number" min="0" max="20" value={m.banos} onChange={set('banos')} /></Campo>
          <Campo etiqueta="Pisos"><input type="number" min="1" max="10" value={m.pisos} onChange={set('pisos')} /></Campo>
          <Campo etiqueta="Etiqueta (opcional)" ayuda="Ej: Más solicitado"><input value={m.etiqueta} onChange={set('etiqueta')} maxLength={40} /></Campo>
          <Campo etiqueta="Orden" ayuda="Menor número = aparece primero"><input type="number" min="0" value={m.orden} onChange={set('orden')} /></Campo>
          <Campo etiqueta="Dirección (opcional)" ayuda={`/casas/${m.linea}/${m.slug || 'se-genera-del-nombre'}`}><input value={m.slug} onChange={set('slug')} maxLength={80} /></Campo>
        </div>
        <label className="ad-check"><input type="checkbox" checked={m.publicado} onChange={set('publicado')} /> Publicado (visible en el sitio)</label>
      </fieldset>

      <fieldset>
        <legend>Fotos</legend>
        <p className="ad-ayuda">La primera es la portada. Se reducen automáticamente para que la página cargue rápido.</p>
        <ul className="ad-fotos">
          {m.fotos.map((src, i) => (
            <li key={src}>
              <img src={src} alt={`Foto ${i + 1}`} />
              {i === 0 && <span className="ad-portada">Portada</span>}
              <div>
                <button type="button" onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Mover antes">◀</button>
                <button type="button" onClick={() => mover(i, 1)} disabled={i === m.fotos.length - 1} aria-label="Mover después">▶</button>
                <button type="button" className="x" onClick={() => setM((x) => ({ ...x, fotos: x.fotos.filter((_, n) => n !== i) }))} aria-label="Quitar foto">✕</button>
              </div>
            </li>
          ))}
          <li className="ad-subir">
            <label>
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => { subirFotos([...e.target.files]); e.target.value = '' }} />
              {subiendo > 0 ? 'Subiendo…' : '+ Subir fotos'}
            </label>
          </li>
        </ul>
      </fieldset>

      <fieldset>
        <legend>Ficha descargable (PDF)</legend>
        {m.pdf ? (
          <p className="ad-pdf"><a href={m.pdf} target="_blank" rel="noreferrer">Ver PDF actual</a> <button type="button" className="ad-btn peligro" onClick={() => setM((x) => ({ ...x, pdf: '' }))}>Quitar</button></p>
        ) : <p className="ad-ayuda">Sin PDF: los botones de descarga no se mostrarán.</p>}
        <label className="ad-btn archivo"><input type="file" accept="application/pdf" onChange={(e) => { if (e.target.files[0]) subirPdf(e.target.files[0]); e.target.value = '' }} />{m.pdf ? 'Reemplazar PDF' : 'Subir PDF'}</label>
      </fieldset>

      <fieldset>
        <legend>Descripción y recintos</legend>
        <Campo etiqueta="Descripción corta" ancho><textarea rows="4" maxLength={2000} value={m.descripcion} onChange={set('descripcion')} /></Campo>
        <Campo etiqueta="Recintos destacados" ayuda="Uno por línea. Ej: Cocina independiente" ancho><textarea rows="3" value={recintos} onChange={(e) => setRecintos(e.target.value)} /></Campo>
      </fieldset>

      <fieldset>
        <legend>Personaliza tu modelo (adicionales)</legend>
        <p className="ad-ayuda">Opcionales que el cliente puede marcar; su valor se suma al total estimado.</p>
        {m.adicionales.map((a, i) => (
          <div className="ad-fila3" key={i}>
            <input placeholder="Nombre (ej: Añadir piso SIP)" value={a.nombre} onChange={(e) => ad.cambiar(i, 'nombre', e.target.value)} />
            <input placeholder="Detalle (opcional)" value={a.detalle} onChange={(e) => ad.cambiar(i, 'detalle', e.target.value)} />
            <input type="number" min="0" step="1000" placeholder="Valor CLP" value={a.precio} onChange={(e) => ad.cambiar(i, 'precio', e.target.value)} />
            <button type="button" className="ad-btn peligro" onClick={() => ad.quitar(i)}>Quitar</button>
          </div>
        ))}
        <button type="button" className="ad-btn" onClick={() => setM((x) => ({ ...x, adicionales: [...x.adicionales, { id: '', nombre: '', detalle: '', precio: '' }] }))}>+ Agregar adicional</button>
      </fieldset>

      <fieldset>
        <legend>Características principales</legend>
        <div className="ad-grid dos">
          <Campo etiqueta="Superficie" ayuda="Una línea por dato" ancho><textarea rows="5" value={sup} onChange={(e) => setSup(e.target.value)} /></Campo>
          <Campo etiqueta="Distribución" ayuda="Una línea por dato" ancho><textarea rows="5" value={dist} onChange={(e) => setDist(e.target.value)} /></Campo>
        </div>
        <Campo etiqueta="Sistema constructivo" ancho><input value={m.sistema.texto} onChange={(e) => setM((x) => ({ ...x, sistema: { ...x.sistema, texto: e.target.value } }))} placeholder="Ej: Paneles SIP con vigas a la vista" /></Campo>
        <p className="ad-ayuda">Espesores (recuadros bajo el sistema constructivo)</p>
        {m.sistema.espesores.map((es, i) => (
          <div className="ad-fila2" key={i}>
            <input placeholder="Valor (ej: 124 mm)" value={es.valor} onChange={(e) => setEsp(i, 'valor', e.target.value)} />
            <input placeholder="Etiqueta (ej: Muros ext.)" value={es.etiqueta} onChange={(e) => setEsp(i, 'etiqueta', e.target.value)} />
            <button type="button" className="ad-btn peligro" onClick={() => setM((x) => ({ ...x, sistema: { ...x.sistema, espesores: x.sistema.espesores.filter((_, n) => n !== i) } }))}>Quitar</button>
          </div>
        ))}
        {m.sistema.espesores.length < 6 && <button type="button" className="ad-btn" onClick={() => setM((x) => ({ ...x, sistema: { ...x.sistema, espesores: [...x.sistema.espesores, { valor: '', etiqueta: '' }] } }))}>+ Agregar espesor</button>}
      </fieldset>

      <div className="ad-pie">
        <button type="button" className="ad-btn" onClick={onCancelar}>Cancelar</button>
        <button className="ad-btn rojo" disabled={guardando || subiendo > 0}>{guardando ? 'Guardando…' : 'Guardar modelo'}</button>
      </div>
    </form>
  )
}

/* ---------- raíz ---------- */
export default function Admin() {
  const [estado, setEstado] = useState('cargando') // cargando | login | listo
  const [configurado, setConfigurado] = useState(true)
  const [modelos, setModelos] = useState([])
  const [editando, setEditando] = useState(null) // null | {} (nuevo) | modelo
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    document.title = 'Administrar modelos · Valle Construcciones'
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex,nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const cargar = useCallback(async () => {
    try { setModelos(await api('/api/admin/modelos')); setEstado('listo') }
    catch (e) { if (e.status === 401) setEstado('login'); else { setEstado('login'); setAviso(e.message) } }
  }, [])
  useEffect(() => {
    api('/api/auth').then((r) => { setConfigurado(r.configurado); return r.admin ? cargar() : setEstado('login') }).catch(() => setEstado('login'))
  }, [cargar])

  const salir = async () => { await api('/api/auth', { method: 'DELETE' }).catch(() => {}); setEstado('login') }

  if (estado === 'cargando') return <div className="ad"><p className="ad-cargando">Cargando…</p></div>
  if (estado === 'login') return <div className="ad"><Acceso configurado={configurado} onEntrar={cargar} /></div>
  return (
    <div className="ad">
      <div className="ad-wrap">
        {editando ? (
          <Editor inicial={editando.id ? editando : null} onCancelar={() => setEditando(null)}
            onGuardado={(msg) => { setEditando(null); setAviso(msg); cargar() }} />
        ) : (
          <Lista modelos={modelos} aviso={aviso} onNuevo={() => { setAviso(''); setEditando({}) }} onEditar={(m) => { setAviso(''); setEditando(m) }} onCambio={cargar} onSalir={salir} />
        )}
      </div>
    </div>
  )
}
