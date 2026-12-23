CREATE TABLE IF NOT EXISTS modelos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  linea TEXT NOT NULL,
  nombre TEXT NOT NULL,
  m2 REAL NOT NULL DEFAULT 0,
  dormitorios INTEGER NOT NULL DEFAULT 0,
  banos INTEGER NOT NULL DEFAULT 0,
  pisos INTEGER NOT NULL DEFAULT 1,
  precio INTEGER NOT NULL DEFAULT 0,
  etiqueta TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 100,
  publicado INTEGER NOT NULL DEFAULT 1,
  data TEXT NOT NULL DEFAULT '{}',
  actualizado TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_modelos_linea ON modelos(linea, publicado, orden);
INSERT OR IGNORE INTO modelos (slug, linea, nombre, m2, dormitorios, banos, pisos, precio, etiqueta, orden, publicado, data) VALUES ('clasica-75', 'clasica', 'Clásica 75', 75, 3, 1, 1, 11200000, 'Más solicitado', 1, 1, '{"descripcion":"Vivienda de un piso que separa la zona social de la zona de descanso: living-comedor integrado con cocina y logia, y hacia el otro costado tres dormitorios y un baño. Construida con paneles SIP y vigas a la vista, con interiores amplios y luminosos.","recintos":["Cocina independiente","Logia y acceso"],"fotos":["/img/modelos/clasica-75/1.webp","/img/modelos/clasica-75/2.webp","/img/modelos/clasica-75/3.webp","/img/modelos/clasica-75/4.webp","/img/modelos/clasica-75/5.webp"],"pdf":"/docs/ficha-clasica-75.pdf","adicionales":[{"id":"piso-sip","nombre":"Añadir piso SIP","detalle":"Piso estructural con paneles SIP","precio":2750000},{"id":"radier","nombre":"Añadir radier","detalle":"(Según estudio previo)","precio":8750000}],"superficie":["Total construida: 75 m²","Vivienda de 1 piso"],"distribucion":["Living-comedor","Cocina y logia","3 dormitorios · 1 baño","Acceso"],"sistema":{"texto":"Paneles SIP con vigas a la vista","espesores":[{"valor":"124 mm","etiqueta":"Muros ext."},{"valor":"97 mm","etiqueta":"Muros int."},{"valor":"124 mm","etiqueta":"Techumbre"}]}}');
