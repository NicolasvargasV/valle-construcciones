import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EMPRESA, waLink } from '../data.js'
import { useTitle } from '../hooks.js'
import { PageHero, SecHead, Ubicacion } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

const TIPOS = ['Paneles SIP', 'Casa llave en mano', 'Ampliación o segundo piso', 'Otro proyecto']
const VACIO = { nombre: '', telefono: '', email: '', tipo: TIPOS[0], comuna: '', mensaje: '' }

function validar(f) {
  const e = {}
  if (f.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre.'
  if (!f.telefono.trim() && !f.email.trim()) e.telefono = 'Déjanos un teléfono o un correo para responderte.'
  if (f.telefono.trim() && f.telefono.replace(/\D/g, '').length < 8) e.telefono = 'Revisa el teléfono (mínimo 8 dígitos).'
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Revisa el correo.'
  if (f.mensaje.trim().length < 10) e.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).'
  return e
}

function resumen(f) {
  const datos = [
    `Hola, soy ${f.nombre.trim()}.`,
    `Me interesa: ${f.tipo}.`,
    f.comuna.trim() && `Comuna/ciudad: ${f.comuna.trim()}.`,
    f.telefono.trim() && `Teléfono: ${f.telefono.trim()}.`,
    f.email.trim() && `Correo: ${f.email.trim()}.`,
  ].filter(Boolean)
  return `${datos.join('\n')}\n\n${f.mensaje.trim()}`
}

export default function Contacto() {
  useTitle('Contacto')
  const [params] = useSearchParams()
  const producto = params.get('producto')
  const [f, setF] = useState(() => ({
    ...VACIO,
    tipo: producto && /casa|tiny/i.test(producto) ? TIPOS[1] : TIPOS[0],
    mensaje: producto ? `Quiero cotizar: ${producto}.` : '',
  }))
  const [err, setErr] = useState({})
  const [enviado, setEnviado] = useState(null)

  const set = (k) => (ev) => {
    setF((x) => ({ ...x, [k]: ev.target.value }))
    if (err[k]) setErr((x) => ({ ...x, [k]: undefined }))
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const e = validar(f)
    setErr(e)
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus()
      return
    }
    setEnviado(f)
    setTimeout(() => document.querySelector('.form.ok')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30)
  }

  const reset = () => { setEnviado(null); setF(VACIO); setErr({}) }

  const campo = (k, label, props = {}) => (
    <div className={`f${err[k] ? ' bad' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {props.as === 'textarea' ? (
        <textarea id={`f-${k}`} rows="5" value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} placeholder={props.placeholder} />
      ) : (
        <input id={`f-${k}`} type={props.type || 'text'} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} placeholder={props.placeholder} autoComplete={props.autoComplete} inputMode={props.inputMode} />
      )}
      {err[k] && <small className="err" id={`e-${k}`}>{err[k]}</small>}
    </div>
  )

  const texto = enviado ? resumen(enviado) : ''

  return (
    <>
      <PageHero eyebrow="Hablemos" titulo="Contáctanos"
        texto="Cotiza sin costo. Un ejecutivo te responderá a la brevedad." />

      <section className="contact">
        <div className="wrap">
          <SecHead eyebrow="Cotización" titulo="Cuéntanos sobre" resalte="tu proyecto" />
          <div className="grid">
            <div className="info rv">
              <h3>Datos de contacto</h3>
              <a className="row" href={`tel:${EMPRESA.telefonoLink}`}><div className="ic"><I.Phone /></div><div><b>Teléfono / WhatsApp</b><span>{EMPRESA.telefono}</span></div></a>
              <a className="row" href={`mailto:${EMPRESA.email}`}><div className="ic"><I.Mail /></div><div><b>Email</b><span>{EMPRESA.email}</span></div></a>
              <div className="row"><div className="ic"><I.Pin /></div><div><b>Ubicación</b><span>{EMPRESA.ciudad} · Despacho a todo el país</span></div></div>
              <div className="row"><div className="ic"><I.Clock /></div><div><b>Horario</b><span>{EMPRESA.horario}</span></div></div>
              <a className="btn wa block" href={waLink()} target="_blank" rel="noopener noreferrer"><I.WhatsApp /> Escríbenos por WhatsApp</a>
            </div>

            {enviado ? (
              <div className="form ok rv in" role="status" aria-live="polite">
                <div className="okic"><I.Check /></div>
                <h3>¡Gracias, {enviado.nombre.split(' ')[0]}!</h3>
                <p>Recibimos tus datos. Para que tu solicitud nos llegue de inmediato, envíala por el canal que prefieras:</p>
                <pre className="resumen">{texto}</pre>
                <div className="acts">
                  <a className="btn wa" href={waLink(texto)} target="_blank" rel="noopener noreferrer"><I.WhatsApp /> Enviar por WhatsApp</a>
                  <a className="btn outline" href={`mailto:${EMPRESA.email}?subject=${encodeURIComponent(`Cotización web · ${enviado.tipo}`)}&body=${encodeURIComponent(texto)}`}><I.Mail /> Enviar por correo</a>
                </div>
                <button type="button" className="link" onClick={reset}>Hacer otra consulta</button>
              </div>
            ) : (
              <form className="form rv" onSubmit={onSubmit} noValidate>
                <div className="two">
                  {campo('nombre', 'Nombre *', { placeholder: 'Tu nombre', autoComplete: 'name' })}
                  {campo('telefono', 'Teléfono', { type: 'tel', placeholder: '+56 9 ...', autoComplete: 'tel', inputMode: 'tel' })}
                </div>
                <div className="two">
                  {campo('email', 'Email', { type: 'email', placeholder: 'tucorreo@ejemplo.cl', autoComplete: 'email' })}
                  {campo('comuna', 'Comuna / ciudad', { placeholder: 'Ej: Catemu', autoComplete: 'address-level2' })}
                </div>
                <div className="f">
                  <label htmlFor="f-tipo">¿Qué necesitas?</label>
                  <select id="f-tipo" value={f.tipo} onChange={set('tipo')}>
                    {TIPOS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                {campo('mensaje', 'Mensaje *', { as: 'textarea', placeholder: 'Cuéntanos sobre tu proyecto: metros, plazos, terreno...' })}
                <button className="btn block" type="submit">Enviar solicitud <I.Arrow /></button>
                <p className="note">* Campos obligatorios. Déjanos al menos un teléfono o un correo.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <Ubicacion />
    </>
  )
}
