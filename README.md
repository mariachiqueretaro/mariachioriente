# Mariachi Querétaro Oriente Antioqueño

Sitio estático publicado en [GitHub Pages](https://mariachiqueretaro.github.io/mariachioriente/).

## Página principal y páginas municipales

La portada `index.html` y las diez páginas `mariachi-en-*.html` se publican como HTML completo, con sus direcciones, títulos, metadescripciones, datos estructurados y contenido local propios. No necesitan JavaScript para que un buscador lea ese contenido. Las once páginas utilizan los mismos estilos, fuentes y scripts.

| Archivo o directorio | Qué se mantiene allí |
| --- | --- |
| `index.html` | Contenido y metadatos propios de la portada (Rionegro y Oriente Antioqueño). |
| `_municipios/plantilla.html` | Estructura común de las páginas municipales. |
| `_municipios/datos.json` | Municipio, descripción SEO, texto principal y ejemplo de ubicación. |
| `_municipios/locales/` | Contenido particular y opciones de cotización de cada municipio. |
| `assets/css/municipios.css` | Estilos compartidos; incluye las opciones de cotización locales. |
| `assets/fonts/` | Fuentes WOFF2 locales versionadas y licencias originales. |
| `assets/js/analytics.js` | Google Analytics y medición de clics en WhatsApp. |
| `assets/js/municipios.js` | Menú, formulario, navegación, banner y consentimiento. |
| `scripts/generar_municipios.py` | Generador de los diez HTML municipales y sincronización de referencias de la portada. |

Para editar las páginas municipales, modificar la fuente correspondiente; la portada se edita directamente en `index.html`. Después de modificar recursos compartidos o fuentes municipales, ejecutar desde la raíz:

```sh
python3 scripts/generar_municipios.py
python3 scripts/generar_municipios.py --check
```

El generador utiliza únicamente la biblioteca estándar de Python 3. Actualiza las referencias versionadas de CSS y JS cuando su contenido cambia y verifica las fuentes WOFF2 con hash en el nombre. También sincroniza las referencias versionadas y precargas de `index.html`, sin cambiar su contenido. No editar manualmente los archivos `mariachi-en-*.html`: se regeneran a partir de las fuentes.

Prueba opcional de regresión del JavaScript mediante un DOM simulado (sin abrir WhatsApp ni enviar Analytics):

```sh
node scripts/verificar_interacciones.cjs
```

Para desplegar, incluir en el commit las fuentes modificadas, los recursos compartidos y los HTML generados. GitHub Pages sigue sirviendo esos HTML directamente; no necesita ejecutar Python ni instalar dependencias. Si se añade otro municipio, revisar también el sitemap y la navegación del sitio principal.

### Rendimiento y accesibilidad

- La imagen de portada es un elemento `picture` de alta prioridad con variantes y compresión adaptadas a móviles, tabletas y escritorio; la variante para teléfonos no supera los 900 px de ancho. La foto sigue alojada en Unsplash. La imagen de la sección Nosotros utiliza carga diferida.
- La pantalla de carga y la dependencia externa AOS siguen eliminadas. Los efectos visuales originales se recuperaron mediante CSS e IntersectionObserver local, sin ocultar contenido esencial ni bloquear la carga; se desactivan con la preferencia de movimiento reducido. Los iconos de Font Awesome 6.4.0 se sirven con fuentes WOFF2 locales que solo incluyen los glifos utilizados. Las cuatro familias tipográficas conservan su diseño con subconjuntos latinos locales, sin hojas externas de Google Fonts. Los nombres de familia de los derivados se adaptaron a sus licencias OFL; consultar `assets/fonts/README.md`.
- El banner de reseñas recupera su posición original debajo del menú y antes de la portada. Al cerrarlo, no queda un doble margen. La navegación mantiene el botón nativo, el desplazamiento CSS y la altura estable. El título del banner sigue siendo un párrafo, para no alterar la jerarquía de encabezados.
- Las métricas de Analytics se encolan con el consentimiento inicial denegado. La biblioteca externa se solicita tras la carga o a los 1.8 segundos, y de inmediato al iniciar una conversión o aceptar cookies. Esto evita que bloquee la ruta crítica.
- La prueba `node scripts/verificar_interacciones.cjs` prueba la cola de Analytics y las interacciones de la portada y los diez municipios con un DOM simulado; no envía mensajes ni datos reales.

La portada conserva su contenido, metadatos, datos estructurados y enlaces de cobertura, pero comparte los recursos probados de las páginas municipales. Su formulario conserva el encabezado de solicitud «Oriente Antioqueño» y el evento de conversión original.
