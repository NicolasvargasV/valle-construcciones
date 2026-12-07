import { Link } from 'react-router-dom'
import { CASAS } from '../data.js'
import { useTitle } from '../hooks.js'
import { CasaCard, CtaBand, PageHero, SecHead, VideoAuto } from '../components/Bloques.jsx'
import * as I from '../icons.jsx'

export default function Casas() {
  useTitle('Casas SIP')
  return (
    <>
      <PageHero eyebrow="Llave en mano" titulo="Casas con paneles SIP" img="/img/hero.jpg"
        texto="Viviendas diseñadas y construidas con sistema SIP: más rápidas de levantar y más eficientes para vivir." />

      <section className="casas">
        <div className="wrap">
          <SecHead center dark eyebrow="Modelos" titulo="Encuentra tu" resalte="casa SIP"
            texto="Cada modelo se adapta a tu terreno y a tus necesidades. También construimos proyectos a medida." />
          <div className="grid">
            {CASAS.map((c) => (
              <CasaCard key={c.nombre} c={c}>
                <Link className="more" to={`/contacto?producto=${encodeURIComponent(c.nombre)}`}>Cotizar este modelo →</Link>
              </CasaCard>
            ))}
          </div>
        </div>
      </section>

      <section className="obra-video">
        <div className="wrap">
          <div className="ov-txt rv">
            <span className="eyebrow">Obra real</span>
            <h2>Así se levanta una <em>casa SIP</em></h2>
            <div className="rule" />
            <p>Muros de paneles SIP ya montados en terreno: estructura y aislación en una sola pieza, en una obra en seco, limpia y veloz.</p>
            <ul>
              <li><I.Check /> Paneles fabricados en Chagres, Catemu</li>
              <li><I.Check /> Montaje rápido, sin faenas húmedas</li>
              <li><I.Check /> Despacho a obra en todo Chile</li>
            </ul>
            <Link className="btn" to="/contacto?producto=Casa%20SIP">Cotizar mi casa <I.Arrow /></Link>
          </div>
          <VideoAuto className="ov-video" src="/video/obra-sip.mp4" label="Video de una casa SIP en obra" />
        </div>
      </section>

      <section>
        <div className="wrap">
          <SecHead center eyebrow="Cómo trabajamos" titulo="De la idea a" resalte="tu casa terminada" />
          <ol className="tl">
            {[
              ['Conversamos', 'Nos cuentas qué necesitas, tu terreno y tu presupuesto.'],
              ['Diseño y cotización', 'Ajustamos el modelo o diseñamos uno a medida, con precio claro.'],
              ['Fabricación y despacho', 'Preparamos los paneles y los llevamos a tu obra.'],
              ['Montaje y entrega', 'Montaje en seco y entrega lista para habitar.'],
            ].map(([t, d], n) => (
              <li className="rv" key={t}><span className="n">{n + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
