# Fuente del calendario de adviento

- `template.html`: diseño y lógica (entrada con dos llaves, puertas, tipos de sorpresa).
- `build.mjs`: cifra `contenido.json` con la clave y genera `../index.html`.
- `extraer.mjs`: recupera `contenido.json` descifrando el `index.html` publicado.
- `contenido.json` **no se sube nunca** (está en .gitignore): tiene el contenido en texto plano.

Flujo para editar: `node extraer.mjs CLAVE` → editar `contenido.json` → `node build.mjs CLAVE` → commit de `index.html` y push.

Tipos de puerta: nota, foto, audio, cancion (youtube + url), vale, trivia (ok / todas), razones, raspa, memoria, pista, timeline, reto, duelo (jugadores, stats, resultado: [gana 1°, gana 2°, empate]), pedido (grupos con opciones → comanda; orden, mesa, incluye).
Varias sorpresas en una puerta: campo `secciones` = lista de {tipo, subtitulo, intro, ...} (máx. una de cada tipo por puerta).
Campos comunes: titulo, antes, intro, pie, texto, firma, juramento.
