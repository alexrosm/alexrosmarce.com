# alexrosmarce.com

Cuaderno de taller de Àlex Ros. Web estática hecha con [Astro](https://astro.build), en castellano y catalán.

## Cómo está organizado

- `src/content/notas/es/` y `src/content/notas/ca/`: una nota por archivo Markdown, en cada idioma.
- `src/content/proyectos/es/` y `.../ca/`: los proyectos.
- `src/lib/site.ts`: nombre, dominio y todos los textos fijos de la web en los dos idiomas.
- `src/styles/global.css`: el diseño.

## Añadir una nota

1. Crea un archivo en `src/content/notas/es/` y otro en `src/content/notas/ca/`. El nombre del archivo es la dirección de la página.
2. Los dos archivos comparten la misma `key`; así el selector de idioma sabe que son la misma nota.
3. Cabecera de cada archivo:

```yaml
---
key: identificador-comun        # igual en es y ca
num: "004"                      # número de la nota
title: Título de la nota
lead: Una frase que se ve en la portada.
kind: decision                  # decision | pregunta | reflexion
topic: taller                   # cuaderno | taller | fabricar | ia | circulari | dia
project: sistema-gestion        # opcional: key del proyecto
step: 3                         # opcional: orden dentro del proyecto (si no, va por número)
estado: en-curso                # opcional: en-curso | hecho (por defecto, hecho)
idea: La idea en una frase.     # opcional
draft: true                     # true = no se publica
---
```

Las notas con `draft: true` se ven en local pero no salen en la web publicada. Para publicarlas, cambia a `draft: false`.

Un proyecto solo aparece en la web cuando tiene al menos una nota publicada.

## Cómo se ordena la web

- La portada enseña solo las 6 últimas notas y enlaza a `/notas/` (`/ca/notes/`), donde están todas: por proyecto y por tema.
- Cada tema tiene su página: `/temas/<tema>/` (`/ca/temes/<tema>/`).
- Las notas de un proyecto van en orden, para leerse como una historia. El orden lo da `step` y, si no lo hay, el número de nota. Cada nota de un proyecto enlaza a la nota anterior y a la siguiente del proyecto.
- Las notas `estado: en-curso` son trabajo que aún estamos haciendo: llevan la etiqueta "En curso" y se van completando (qué hemos hecho, qué ha fallado, qué hemos cambiado y qué hemos decidido). Cuando se termina, se cambia a `hecho`.
- La página de cada proyecto tiene un bloque "Dónde estamos" que se calcula solo con las notas publicadas: lo que está en curso y lo que ya está hecho.
- En la cabecera de un proyecto se puede añadir `now: Texto` para decir en qué estamos ahora; sale arriba en la página del proyecto.

## Trabajar en local

```
npm install
npm run dev      # http://localhost:4321 (se ven los borradores)
npm run build    # genera la web en dist/
```

## Publicación

Cloudflare Pages, conectado a este repositorio: comando `npm run build`, carpeta de salida `dist`.

## Respuestas de los lectores

Al final de cada nota puede haber un formulario para responder. Lo que llega **no se publica solo**: se guarda en Cloudflare y solo lo lee el autor.

- El código que lo recibe está en `worker/index.js`. Solo atiende las direcciones `/api/*`.
- **Encenderlo:** poner `repliesOn: true` en `src/lib/site.ts` y `"RESPUESTAS_ON": "1"` en `wrangler.jsonc`. Los dos a la vez.
- **Leer las respuestas:** en `/api/respuestas`, con una clave. La clave se define en el panel de Cloudflare como secreto `ADMIN_KEY` (Settings → Variables and Secrets). Sin ese secreto, la página no existe.
- **Incorporar una respuesta a una nota:** añadirla en la cabecera de la nota, en los dos idiomas:

```yaml
respuestas:
  - nombre: Nombre de quien responde
    oficio: A qué se dedica        # opcional
    texto: Lo que ha contestado.
linkedin: https://www.linkedin.com/posts/...   # opcional: enlace a la publicación
```

- Filtros contra el spam: un campo trampa invisible, un tiempo mínimo para rellenar el formulario, un máximo de enlaces y tres envíos por visitante y hora. No se guarda la dirección IP.
- `/api/estado` dice si el formulario está abierto y si el almacén está disponible.
