# Valle Construcciones · valleconstrucciones.cl

Sitio web de Valle Construcciones (paneles SIP y casas llave en mano), hecho con **React + Vite** y pensado para publicarse como sitio estático en **Cloudflare Pages**.

## Páginas

| Ruta        | Contenido                                               |
|-------------|---------------------------------------------------------|
| `/`         | Inicio: carrusel, quiénes somos, características, paneles, casas |
| `/paneles`  | Catálogo de paneles SIP y anatomía del panel            |
| `/casas`    | Modelos de casas SIP y proceso de trabajo               |
| `/nosotros` | La empresa                                              |
| `/contacto` | Datos de contacto y formulario de cotización            |

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera la carpeta dist/
npm run preview  # sirve dist/ localmente
```

## Publicar en Cloudflare Pages

En Cloudflare: Workers & Pages → Create → Pages → Connect to Git → elegir este repositorio.

- **Framework preset:** Vite (o React (Vite))
- **Build command:** `npm run build`
- **Build output directory:** `dist`

Las rutas como `/contacto` funcionan solas: si no hay un `404.html`, Cloudflare Pages sirve `index.html` para cualquier ruta (modo SPA).
Luego, en *Custom domains*, agrega `valleconstrucciones.cl`.

## Editar contenido

- Teléfono, correo, horario y redes: `src/data.js` (`EMPRESA`).
- Paneles y modelos de casas: `src/data.js` (`PANELES`, `CASAS`).
- Imágenes: `public/img/`.
- Estilos y colores: `src/styles.css` (variables en `:root`).

## Formulario de contacto

El formulario valida los datos en el navegador y luego permite enviar la solicitud por **WhatsApp** o **correo** con el mensaje ya armado. No necesita servidor. Si más adelante se quiere que llegue directo a un correo, se puede agregar una Cloudflare Pages Function o un servicio como Formspree.

## Referencia

`VALLE_CONSTRUCCIONES.html` es la maqueta original de diseño en la que se basa este sitio; `img_paneles/` son sus imágenes originales.
