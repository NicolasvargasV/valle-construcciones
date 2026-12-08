import { PRECIOS, waLink } from '../data.js'
import { useTitle } from '../hooks.js'
import { Anatomia, CtaBand, Medidas, PageHero, SecHead } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

export default function Paneles() {
  useTitle('Paneles SIP')
  return (
    <>
      <PageHero grande lado img="/img/paneles-prensa.png" pos="center 60%" eyebrow="Línea de productos" titulo="Paneles SIP"
        texto="Paneles estructurales aislantes para muros, tabiques y cubiertas, con despacho a todo Chile." />

      <section className="precios">
        <div className="wrap">
          <SecHead eyebrow="Lista de precios" titulo="Elige el panel" resalte="para tu proyecto"
            texto="Valores por panel con IVA incluido. El espesor total depende de la estructura de pino." />
          <div className="pz-grid">
            {PRECIOS.map((p) => (
              <article className="pz rv" key={p.id}>
                <div className="pz-img">
                  <img src={p.img} alt={p.nombre} loading="lazy" />
                  <span className="tag">Pino {p.palo} · {p.mm} mm</span>
                </div>
                <div className="pz-bd">
                  <h3><Medidas>{p.nombre}</Medidas></h3>
                  <p>{p.desc}</p>
                  <div className="pz-pie">
                    <div className="pz-precio"><b>{p.precio}</b><small>IVA incluido</small></div>
                    <a className="more" href={waLink(`Hola, quiero cotizar el ${p.nombre} (${p.precio} IVA inc.). ¿Me pueden dar más información?`)} target="_blank" rel="noopener noreferrer">Cotizar <I.Arrow /></a>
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
