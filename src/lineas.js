// Líneas de casas. Cada una tiene su página: /casas/<id>
export const LINEAS = [
  { id: 'clasica', nombre: 'Clásica', titulo: ['Modelos Casa', 'Clásica'], img: '/img/modelo-clasica.webp', pos: 'center 40%' },
  { id: 'mediterranea', nombre: 'Mediterránea', titulo: ['Modelos Casa', 'Mediterránea'], img: '/img/modelo-mediterranea.webp', pos: 'center 55%' },
  { id: 'contemporanea', nombre: 'Contemporánea', titulo: ['Modelos Casa', 'Contemporánea'], img: '/img/modelo-tiny.webp', pos: 'center 50%' },
]
export const lineaPorId = (id) => LINEAS.find((l) => l.id === id)
