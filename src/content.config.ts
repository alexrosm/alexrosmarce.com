import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada nota existe en dos archivos (es/ y ca/) que comparten la misma "key".
const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    key: z.string(),
    num: z.string(),
    title: z.string(),
    lead: z.string(),
    kind: z.enum(['decision', 'pregunta', 'reflexion']),
    topic: z.enum(['cuaderno', 'taller', 'fabricar', 'ia', 'circulari', 'dia']),
    project: z.string().optional(),
    // Orden dentro del proyecto (paso 1, 2, 3…). Si no hay, se ordena por número de nota.
    step: z.number().int().positive().optional(),
    // en-curso: trabajo que todavía estamos haciendo; la nota se va completando. hecho: terminado.
    estado: z.enum(['en-curso', 'hecho']).default('hecho'),
    idea: z.string().optional(),
    // Enlace a la publicación de LinkedIn de esta nota, si la hay.
    linkedin: z.string().url().optional(),
    // Respuestas de lectores que se han incorporado a la nota.
    respuestas: z
      .array(z.object({ nombre: z.string(), oficio: z.string().optional(), texto: z.string() }))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    key: z.string(),
    title: z.string(),
    text: z.string(),
    state: z.enum(['en-marcha', 'cerrado']),
    // Opcional: en qué estamos ahora (se ve arriba en la página del proyecto).
    now: z.string().optional(),
  }),
});

export const collections = { notas, proyectos };
