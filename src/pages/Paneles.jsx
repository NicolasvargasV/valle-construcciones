import { Link } from 'react-router-dom'
import { PANELES, waLink } from '../data.js'
import { useTitle } from '../hooks.js'
import { Anatomia, CtaBand, PageHero, SecHead } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

export default function Paneles() {
  useTitle('Paneles SIP')
  return (
    <>
      <PageHero grande lado img="/img/paneles-prensa.png" pos="center 60%" eyebrow="Línea de productos" titulo="Paneles SIP"
        texto="Paneles estructurales aislantes para muros, tabiques y cubiertas, con despacho a todo Chile." />

      <section className="pan">
        <div className="wrap">
          <SecHead eyebrow="Catálogo" titulo="Elige el panel" resalte="para tu proyecto"
            texto="Todos nuestros paneles combinan tableros OSB con núcleo de EPS. Cambia la cara exterior según la terminación que buscas." />
          <div className="plist">
            {PANELES.map((p) => (
              <article className="prow rv" id={p.id} key={p.id}>
                <div className="pimg"><img src={p.img} alt={p.nombre} loading="lazy" /><span className="tag">{p.tag}</span></div>
                <div className="pbody">
                  <h3>{p.nombre}</h3>
                  <p>{p.corto}</p>
                  <h4>Usos recomendados</h4>
                  <ul className="checks">{p.usos.map((u) => <li key={u}><I.Check />{u}</li>)}</ul>
                  <div className="acts">
                    <Link className="btn" to={`/contacto?producto=${encodeURIComponent(p.nombre)}`}>Cotizar este panel</Link>
                    <a className="btn outline" href={waLink(`Hola, quiero cotizar el ${p.nombre}.`)} target="_blank" rel="noopener noreferrer"><I.WhatsApp /> WhatsApp</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Anatomia />
      <CtaBand />
    </>
  )
}
