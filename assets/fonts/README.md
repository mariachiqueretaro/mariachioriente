# Tipografías municipales (WOFF2)

Estas fuentes son subconjuntos de fuentes abiertas, alojados en el mismo sitio. Se conserva el diseño tipográfico original y se reducen los caracteres a los necesarios para español y otros textos de Europa occidental (Latin-1, puntuación y signos tipográficos). Los iconos contienen únicamente los 28 glifos usados en las páginas municipales.

Todas las fuentes derivadas llevan el prefijo **MQ** en sus nombres internos y en CSS para respetar los nombres reservados de las fuentes originales. Los avisos de copyright y las licencias originales se incluyen en este directorio. No se requiere instalar ni descargar ninguna fuente para construir o publicar el sitio.

## Origen y licencias

| Familia local | Fuente original | Licencia |
| --- | --- | --- |
| MQ Titulos | [Cinzel Decorative](https://github.com/google/fonts/tree/main/ofl/cinzeldecorative) | `cinzeldecorative-OFL.txt` |
| MQ Texto | [Poppins](https://github.com/google/fonts/tree/main/ofl/poppins) | `poppins-OFL.txt` |
| MQ Serif | [Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond) | `cormorantgaramond-OFL.txt` |
| MQ Caligrafia | [Dancing Script](https://github.com/google/fonts/tree/main/ofl/dancingscript) | `dancingscript-OFL.txt` |
| MQ Iconos / Marcas | [Font Awesome Free 6.4.0](https://github.com/FortAwesome/Font-Awesome/tree/6.4.0) | `fontawesome-LICENSE.txt` |

Los archivos se derivaron de los TTF públicos de los repositorios indicados mediante FontTools (instanciación de pesos estáticos, subconjunto Latin-1/signos tipográficos e iconos, y codificación WOFF2). Las fuentes de texto conservan sus funciones de composición tipográfica habituales y sus pesos definidos en CSS.

Cada archivo se identifica con los primeros 10 caracteres del SHA-256 de su contenido. Para actualizarlo, conservar los nombres de familia MQ, mantener las licencias, sustituir el archivo incluyendo el nuevo hash, actualizar los `@font-face` de `assets/css/municipios.css` y regenerar los HTML. `scripts/generar_municipios.py --check` valida rutas y hashes, incluidos los dos archivos precargados para el título y el texto de portada.

## Archivos fuente exactos

SHA de los blobs de Git utilizados:

| Archivo original | SHA del blob Git |
| --- | --- |
| `cinzeldecorative-CinzelDecorative-Black.ttf` | `e5294b9ec9c5914fc9b775dc401e6a737d059272` |
| `cinzeldecorative-CinzelDecorative-Bold.ttf` | `7bb0f359939a39da4e0857a3c15a321d780d04e6` |
| `cinzeldecorative-CinzelDecorative-Regular.ttf` | `2308d3465b2363164b4a7ee58b1a107fa7a90ff2` |
| `cormorantgaramond-CormorantGaramond[wght].ttf` | `d992a83ce525c330fad3a19087746bcb2dc038ee` |
| `dancingscript-DancingScript[wght].ttf` | `9f521e7fb357ec9ea9820ebd36a9d7b1f72f2935` |
| `fa-brands-400.ttf` | `989f323b1e32b3522c404c91818fb9b67a5e76c0` |
| `fa-solid-900.ttf` | `1920af1e526a255ee2c70c5c4fe6eca54e768f0e` |
| `poppins-Poppins-Bold.ttf` | `1982f38ab21303459aa1155265052ca599fa58d1` |
| `poppins-Poppins-Medium.ttf` | `a590f5c3e4902a7cb10f4bbc5da0e65e667f7950` |
| `poppins-Poppins-Regular.ttf` | `0bda228ade88b0bb5aac7da2c881d0c3f64d0817` |
| `poppins-Poppins-SemiBold.ttf` | `c30ad104723a0e6e00e54768626cb02c5fdf6aee` |
