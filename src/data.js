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

// Espesores de panel SIP (carrusel del inicio): espesor total, placa OSB y palo bruto dimensionado que lleva.
export const ESPESORES = [
  { mm: 70, osb: '9,5', palo: '2x2' },
  { mm: 90, osb: '9,5', palo: '2x2' },
  { mm: 95, osb: '9,5', palo: '2x3' },
  { mm: 121, osb: '9,5', palo: '2x4' },
]

export const CASAS = [
  { nombre: 'Casa Clásica', m2: 'Desde 48 m²', desc: 'Vivienda de uno o dos pisos con distribución flexible. El modelo más solicitado.', variante: 'clasica', img: '/img/modelo-clasica.webp', alt: 'Casa SIP con revestimiento café y techo inclinado' },
  { nombre: 'Casa Mediterránea', m2: 'Desde 72 m²', desc: 'Líneas rectas y amplios ventanales. Diseño contemporáneo de gran luminosidad.', variante: 'mediterranea', img: '/img/modelo-mediterranea.webp', alt: 'Casa SIP blanca de líneas rectas' },
  { nombre: 'Casa Contemporánea', m2: 'Desde 30 m²', desc: 'Vivienda compacta y eficiente, ideal como primera casa, refugio u oficina.', variante: 'tiny', img: '/img/modelo-tiny.webp', alt: 'Casa SIP compacta con revestimiento gris oscuro' },
]

// Fábrica: dirección, horario, teléfono y ubicación en el mapa.
// Para fijar el punto exacto, cambia `mapa` por coordenadas, por ejemplo '-32.7712,-70.9615'.
export const FABRICA = {
  titulo: 'Fábrica',
  lugar: 'Chagres · Catemu',
  direccion: ['Camino Chagres – Catemu', 'Catemu, Valparaíso'],
  horario: ['Lunes a viernes', '08:30 a 18:00 hrs'],
  telefono: '+56 9 8846 2494',
  telefonoLink: '+56988462494',
  mapa: 'Camino Chagres, Catemu, Valparaíso, Chile',
  foto: '/img/fabrica.webp',
}

const q = () => encodeURIComponent(FABRICA.mapa)
export const mapaEmbed = () => `https://maps.google.com/maps?q=${q()}&z=14&output=embed`
export const mapaVer = () => `https://www.google.com/maps/search/?api=1&query=${q()}`
export const mapaRuta = () => `https://www.google.com/maps/dir/?api=1&destination=${q()}`
export const wazeRuta = () =>
  /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(FABRICA.mapa.replace(/\s/g, ''))
    ? `https://waze.com/ul?ll=${FABRICA.mapa.replace(/\s/g, '')}&navigate=yes`
    : `https://waze.com/ul?q=${q()}&navigate=yes`
