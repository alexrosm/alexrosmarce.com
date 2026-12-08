import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type Note = CollectionEntry<'notas'>;
export type Project = CollectionEntry<'proyectos'>;

// Los borradores (draft: true) se ven al trabajar en local, pero no se publican.
const showDrafts = import.meta.env.DEV;

export const langOf = (entry: { id: string }) => entry.id.split('/')[0] as Lang;
export const slugOf = (entry: { id: string }) => entry.id.split('/').slice(1).join('/');

export async function getNotes(lang: Lang): Promise<Note[]> {
  const all = await getCollection(
    'notas',
    (e) => langOf(e) === lang && (showDrafts || !e.data.draft),
  );
  return all.sort((a, b) => b.data.num.localeCompare(a.data.num));
}

export async function getProjects(lang: Lang): Promise<Project[]> {
  return getCollection('proyectos', (e) => langOf(e) === lang);
}

// Un proyecto solo se enseña si tiene al menos una nota visible.
export async function getVisibleProjects(lang: Lang) {
  const notes = await getNotes(lang);
  const projects = await getProjects(lang);
  return projects
    .map((project) => ({
      project,
      notes: notes.filter((n) => n.data.project === project.data.key),
    }))
    .filter((p) => p.notes.length > 0);
}
