# Armario

Combinador de ropa y guía de estilo: probador con catálogo, capas y valoración, y consejos repartidos en apartados con un buscador común.

`lugares.js` define los apartados y sus hojas. `buscador.js` indexa todo el contenido al abrirse. `preguntar.js` responde ahí mismo a preguntas como «¿qué calcetines van con esto?» según el conjunto del Probador, con las mismas reglas y sin servicios externos.

`estilos.js` explica las maneras de vestir y reparte entre ellas los conjuntos hechos. `ocasiones.js` tiene los conjuntos de cada plan y `propio.js` los monta solo con la ropa marcada como propia. `perfumes.js` tiene la selección de perfumes, las familias y las notas. `guias.js` reúne las guías cortas con dibujos. `cantabrico.js` añade las prendas del estilo cantábrico, sus dibujos en cada color y las tiendas de Donostia. `cinturones.js` tiene la guía de cinturones y dibuja los de ante y lona. `mistallas.js` guarda la talla de cada marca y compara la tabla de una tienda, y `deseos.js` lleva la lista de deseos. `zapatos.js`, `abrigos.js`, `cuerpo.js` y `calidad.js` son las guías de cada tema. Sus recomendaciones no deben contradecir los avisos de `criterio.js`.

Es una aplicación estática sin compilación. Para probarla en local, sirve la carpeta con cualquier servidor HTTP, por ejemplo `python3 -m http.server`.

## Datos personales

El repositorio no contiene datos personales. El perfil, las prendas marcadas, los conjuntos, las tallas y la lista de deseos con sus fotos se guardan en el `localStorage` del navegador y no se envían a ningún servidor. Desde el icono de perfil se puede editar el perfil, descargar una copia de seguridad e importarla en otro dispositivo.

No subas aquí los archivos `mi-perfil*.json` ni `armario-copia*.json`. Están excluidos en `.gitignore`.

## Guías añadidas en la v55

- `relojes.js`: tamaño según la muñeca, tipos y correas (Cómo llevarlo).
- `etiqueta.js`: cóctel, chaqué, esmoquin y frac, y las partes de un traje (Qué ponerme).
- `deporte.js`: gimnasio, correr, monte, playa, surf y casa (Qué ponerme).
- `orden.js`: dónde va cada cosa, cambio de temporada y polilla (Comprar y cuidar).
- `aseo.js`: piel, afeitado, manos, sudor y sol (Cara y pelo).
