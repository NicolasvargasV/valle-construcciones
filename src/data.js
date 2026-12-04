// Datos de la empresa: edita aquí teléfono, correo y textos que se repiten en el sitio.
export const EMPRESA = {
  nombre: 'Valle Construcciones',
  telefono: '+56 9 4514 3268',
  telefonoLink: '+56945143268',
  whatsapp: '56945143268',
  email: 'contacto@cdcsuministros.cl',
  ciudad: 'Catemu, Chile',
  horario: 'Lunes a viernes · 9:00 a 18:00 hrs',
  redes: { facebook: '#', instagram: '#', linkedin: '#' },
}

export const waLink = (texto = '') =>
  `https://wa.me/${EMPRESA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

export const PANELES = [
  {
    id: 'osb',
    nombre: 'Panel OSB · OSB',
    tag: 'OSB / OSB',
    img: '/img/panel-osb.png',
    corto: 'El clásico estructural: dos caras de OSB listas para recibir cualquier terminación.',
    usos: ['Muros perimetrales', 'Tabiques estructurales', 'Losas y entrepisos'],
  },
  {
    id: 'smart',
    nombre: 'Panel Smart',
    tag: 'Smart Panel',
    img: '/img/panel-smart.png',
    corto: 'Cara exterior tipo siding, lista para pintar: fachadas prolijas sin revestir.',
    usos: ['Fachadas', 'Cabañas', 'Ampliaciones'],
  },
  {
    id: 'ranurado',
    nombre: 'Panel Ranurado',
    tag: 'Ranurado',
    img: '/img/panel-ranurado.png',
    corto: 'Terminación estriada decorativa para fachadas y cielos de alto impacto.',
    usos: ['Fachadas decorativas', 'Cielos a la vista', 'Quinchos y terrazas'],
  },
  {
    id: 'techshield',
    nombre: 'Panel TechShield',
    tag: 'TechShield',
    img: '/img/panel-osb.png',
    corto: 'Con barrera radiante para cubiertas: refleja el calor y mejora el confort interior.',
    usos: ['Cubiertas', 'Techumbres', 'Zonas de alta radiación'],
  },
]

export const CASAS = [
  { nombre: 'Casa Clásica', m2: 'Desde 48 m²', desc: 'Vivienda de uno o dos pisos con distribución flexible. El modelo más solicitado.', variante: 'clasica', img: '/img/modelo-clasica.webp', alt: 'Casa SIP con revestimiento café y techo inclinado' },
  { nombre: 'Casa Mediterránea', m2: 'Desde 72 m²', desc: 'Líneas rectas y amplios ventanales. Diseño contemporáneo de gran luminosidad.', variante: 'mediterranea', img: '/img/modelo-mediterranea.webp', alt: 'Casa SIP blanca de líneas rectas' },
  { nombre: 'Casa Contemporánea', m2: 'Desde 30 m²', desc: 'Vivienda compacta y eficiente, ideal como primera casa, refugio u oficina.', variante: 'tiny', img: '/img/modelo-tiny.webp', alt: 'Casa SIP compacta con revestimiento gris oscuro' },
]
