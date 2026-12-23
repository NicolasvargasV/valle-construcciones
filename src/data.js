// Datos de la empresa: edita aquí teléfono, correo y textos que se repiten en el sitio.
export const EMPRESA = {
  nombre: 'Valle Construcciones',
  telefono: '+56 9 4514 3268',
  telefonoLink: '+56945143268',
  whatsapp: '56945143268',
  email: 'sipvalle@valleconstrucciones.cl',
  ciudad: 'Catemu, Chile',
  horario: 'Lunes a viernes · 9:00 a 18:00 hrs',
  redes: { facebook: '#', instagram: '#', linkedin: '#' },
}

export const waLink = (texto = '') =>
  `https://wa.me/${EMPRESA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

// Lista de precios (por panel, IVA incluido). El espesor total depende del pino 2x2…2x6.
const TIPOS = {
  osb: { nombre: 'OSB ambas caras', img: '/img/panel-osb.png', desc: 'Dos caras de OSB listas para recibir cualquier terminación. El panel estructural clásico.' },
  smart: { nombre: 'Smart Panel / OSB', img: '/img/panel-smart.png', desc: 'Cara exterior Smart Panel tipo siding, lista para pintar, e interior de OSB.' },
  terc: { nombre: 'Terciado ranurado / OSB', img: '/img/panel-ranurado.png', desc: 'Cara de terciado ranurado decorativo e interior de OSB, ideal para fachadas.' },
  terc2: { nombre: 'Terciado ranurado ambas caras', img: '/img/panel-ranurado.png', desc: 'Terciado ranurado por ambos lados: terminación a la vista dentro y fuera.' },
}
export const PRECIOS = [
  ['osb', '2x2', 73, '$55.400'],
  ['osb', '2x3', 98, '$60.000'],
  ['osb', '2x4', 125, '$64.900'],
  ['osb', '2x5', 148, '$69.100'],
  ['osb', '2x6', 174, '$73.900'],
  ['smart', '2x2', 73, '$75.400'],
  ['smart', '2x3', 98, '$80.000'],
  ['smart', '2x4', 125, '$84.900'],
  ['smart', '2x5', 148, '$89.100'],
  ['terc', '2x2', 73, '$65.600'],
  ['terc', '2x3', 98, '$70.100'],
  ['terc2', '2x2', 73, '$75.700'],
  ['terc2', '2x3', 98, '$80.200'],
].map(([t, palo, mm, precio]) => ({ id: `${t}-${palo}`, ...TIPOS[t], nombre: `Panel ${palo} ${TIPOS[t].nombre} ${mm} mm`, tipo: TIPOS[t].nombre, palo, mm, precio }))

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
  { id: 'osb-2x2', mm: 73, nombre: 'Panel SIP OSB APA Protec 11,1 mm', palo: '2x2', precio: '$55.400' },
  { id: 'osb-2x3', mm: 98, nombre: 'Panel SIP OSB APA Protec 11,1 mm', palo: '2x3', precio: '$60.000' },
  { id: 'osb-2x4', mm: 125, nombre: 'Panel SIP OSB APA Protec 11,1 mm', palo: '2x4', precio: '$64.900' },
  { id: 'terciado-2x3', mm: 98, nombre: 'Panel SIP Terciado Ranurado / OSB', palo: '2x3', precio: '$70.100' },
  { id: 'smart-2x3', mm: 98, nombre: 'Panel SIP Smartpanel / OSB', palo: '2x3', precio: '$80.000' },
]

export const CASAS = [
  { nombre: 'Casa Clásica', m2: 'Desde 48 m²', desc: 'Vivienda de uno o dos pisos con distribución flexible. El modelo más solicitado.', variante: 'clasica', linea: 'clasica', img: '/img/modelo-clasica.webp', alt: 'Casa SIP con revestimiento café y techo inclinado' },
  { nombre: 'Casa Mediterránea', m2: 'Desde 72 m²', desc: 'Líneas rectas y amplios ventanales. Diseño contemporáneo de gran luminosidad.', variante: 'mediterranea', linea: 'mediterranea', img: '/img/modelo-mediterranea.webp', alt: 'Casa SIP blanca de líneas rectas' },
  { nombre: 'Casa Contemporánea', m2: 'Desde 30 m²', desc: 'Vivienda compacta y eficiente, ideal como primera casa, refugio u oficina.', variante: 'tiny', linea: 'contemporanea', img: '/img/modelo-tiny.webp', alt: 'Casa SIP compacta con revestimiento gris oscuro' },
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
  mapa: '-32.79099,-70.9616884', // Valle Construcciones - Sip Valle (Google Maps)
  foto: '/img/fabrica.webp',
}

const q = () => encodeURIComponent(FABRICA.mapa)
export const mapaEmbed = () => `https://maps.google.com/maps?q=${q()}&z=17&output=embed`
export const mapaVer = () => `https://www.google.com/maps/search/?api=1&query=${q()}`
export const mapaRuta = () => `https://www.google.com/maps/dir/?api=1&destination=${q()}`
export const wazeRuta = () =>
  /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(FABRICA.mapa.replace(/\s/g, ''))
    ? `https://waze.com/ul?ll=${FABRICA.mapa.replace(/\s/g, '')}&navigate=yes`
    : `https://waze.com/ul?q=${q()}&navigate=yes`
