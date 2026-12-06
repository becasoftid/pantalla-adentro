# Pantalla Adentro

Sitio web editorial de cine: cartelera, fichas de películas, personajes y análisis.

## Publicación

El sitio está preparado para GitHub Pages. El archivo principal es `index.html`.

## Política editorial y de verificación

Las fichas combinan tres capas que deben distinguirse antes de una publicación de producción:

- **Datos oficiales:** título, fecha, duración, clasificación, reparto, tráiler e imágenes únicamente cuando exista una fuente identificable.
- **Análisis editorial:** sinopsis interpretativas, lecturas de personajes y cronologías elaboradas por Pantalla Adentro. No deben presentarse como declaraciones oficiales.
- **Disponibilidad comercial:** el directorio de cadenas y teatros es de referencia. No confirma horarios, precios, idioma, formato ni disponibilidad de una película concreta.

Cada dato factual debe conservar una fuente y una fecha de verificación. Cuando no exista confirmación, debe mostrarse como `provisional`, `por confirmar` o `no verificado`. Las puntuaciones deben indicar si son editoriales, provisionales o externas, además de su metodología y número de votos.

Las cronologías deben declarar su criterio: `orden narrativo`, `orden de estreno` o `análisis editorial`. Las miniaturas y los perfiles de personajes deben corresponder al título de la ficha y no reutilizar datos de otra película.

Antes de considerar una versión lista para producción se deben ejecutar `node qa-p0.test.js`, `node qa-p1.test.js`, una revisión de teclado y una validación responsive sobre la URL publicada.
