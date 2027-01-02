# Mariachi Querétaro del Oriente Antioqueño

Sitio estático publicado en [GitHub Pages](https://mariachiqueretaro.github.io/mariachioriente/).

## Páginas municipales

Las diez páginas `mariachi-en-*.html` se publican como HTML completo, con sus direcciones, títulos, metadescripciones, datos estructurados y contenido local propios. No necesitan JavaScript para que un buscador lea ese contenido.

| Archivo o directorio | Qué se mantiene allí |
| --- | --- |
| `_municipios/plantilla.html` | Estructura común de las páginas municipales. |
| `_municipios/datos.json` | Municipio, descripción SEO, texto principal y ejemplo de ubicación. |
| `_municipios/locales/` | Contenido particular y opciones de cotización de cada municipio. |
| `assets/css/municipios.css` | Estilos compartidos; incluye las opciones de cotización locales. |
| `assets/fonts/` | Fuentes WOFF2 locales versionadas y licencias originales. |
| `assets/js/analytics.js` | Google Analytics y medición de clics en WhatsApp. |
| `assets/js/municipios.js` | Menú, formulario, navegación, banner y consentimiento. |
| `scripts/generar_municipios.py` | Generador de los diez HTML estáticos. |

Para editar las páginas municipales, modificar la fuente correspondiente y, desde la raíz del repositorio, ejecutar:

```sh
python3 scripts/generar_municipios.py
python3 scripts/generar_municipios.py --check
```

El generador utiliza únicamente la biblioteca estándar de Python 3. Actualiza las referencias versionadas de CSS y JS cuando su contenido cambia y verifica las fuentes WOFF2 con hash en el nombre. No editar manualmente los archivos `mariachi-en-*.html`: se regeneran a partir de las fuentes.

Prueba opcional de regresión del JavaScript mediante un DOM simulado (sin abrir WhatsApp ni enviar Analytics):

```sh
node scripts/verificar_interacciones.cjs
```

Para desplegar, incluir en el commit las fuentes modificadas, los recursos compartidos y los HTML generados. GitHub Pages sigue sirviendo esos HTML directamente; no necesita ejecutar Python ni instalar dependencias. Si se añade otro municipio, revisar también el sitemap y la navegación del sitio principal.

### Rendimiento y accesibilidad

- La imagen de portada es un elemento `picture` de alta prioridad con variantes y compresión adaptadas a móviles, tabletas y escritorio; la variante para teléfonos no supera los 900 px de ancho. La foto sigue alojada en Unsplash. La imagen de la sección Nosotros utiliza carga diferida.
- Se eliminó la pantalla de carga y la dependencia AOS. Los iconos de Font Awesome 6.4.0 se sirven con fuentes WOFF2 locales que solo incluyen los glifos utilizados. Las cuatro familias tipográficas conservan su diseño con subconjuntos latinos locales, sin hojas externas de Google Fonts. Los nombres de familia de los derivados se adaptaron a sus licencias OFL; consultar `assets/fonts/README.md`.
- El contenido principal y la cotización aparecen antes del banner de reseñas. La navegación utiliza un botón nativo, anclas con desplazamiento CSS y una altura estable.
- Las métricas de Analytics se encolan con el consentimiento inicial denegado. La biblioteca externa se solicita tras la carga o a los 1.8 segundos, y de inmediato al iniciar una conversión o aceptar cookies. Esto evita que bloquee la ruta crítica.
- La prueba `node scripts/verificar_interacciones.cjs` prueba la cola de Analytics y las interacciones con un DOM simulado; no envía mensajes ni datos reales.

La página principal `index.html` permanece independiente en esta fase, sin modificaciones en su código ni en su funcionamiento.
