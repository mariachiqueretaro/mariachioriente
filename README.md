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
| `assets/js/analytics.js` | Google Analytics y medición de clics en WhatsApp. |
| `assets/js/municipios.js` | Menú, formulario, navegación, banner y consentimiento. |
| `scripts/generar_municipios.py` | Generador de los diez HTML estáticos. |

Para editar las páginas municipales, modificar la fuente correspondiente y, desde la raíz del repositorio, ejecutar:

```sh
python3 scripts/generar_municipios.py
python3 scripts/generar_municipios.py --check
```

El generador utiliza únicamente la biblioteca estándar de Python 3. Actualiza las referencias versionadas de CSS y JS cuando su contenido cambia. No editar manualmente los archivos `mariachi-en-*.html`: se regeneran a partir de las fuentes.

Prueba opcional de regresión del JavaScript mediante un DOM simulado (sin abrir WhatsApp ni enviar Analytics):

```sh
node scripts/verificar_interacciones.cjs
```

Para desplegar, incluir en el commit las fuentes modificadas, los recursos compartidos y los HTML generados. GitHub Pages sigue sirviendo esos HTML directamente; no necesita ejecutar Python ni instalar dependencias. Si se añade otro municipio, revisar también el sitemap y la navegación del sitio principal.

La página principal `index.html` permanece independiente en esta fase, sin modificaciones en su código ni en su funcionamiento.
