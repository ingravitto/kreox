import { getCollection, type CollectionEntry } from 'astro:content';

export const CATEGORIAS = {
  nivelacion: 'Nivelación autonivelante',
  azulejos: 'Colocación de azulejos',
  empresa: 'Empresa',
  comunidad: 'Comunidad',
} as const;

export const CATEGORIES_EN = {
  nivelacion: 'Liquid screed',
  azulejos: 'Tile installation',
  empresa: 'Company',
  comunidad: 'Community',
} as const;

export const CATEGORIE_IT = {
  nivelacion: 'Massetto autolivellante',
  azulejos: 'Posa di piastrelle',
  empresa: 'Azienda',
  comunidad: 'Community',
} as const;

/** Una noticia en español (`noticias`), inglés (`news`) o italiano (`notizie`): misma forma, distinta colección. */
export type Post = CollectionEntry<'noticias'> | CollectionEntry<'news'> | CollectionEntry<'notizie'>;

export async function getNoticias() {
  const all = await getCollection('noticias', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getNews() {
  const all = await getCollection('news', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getNotizie() {
  const all = await getCollection('notizie', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const fecha = (d: Date) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const dateEn = (d: Date) => d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const dataIt = (d: Date) => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const noticiaUrl = (n: CollectionEntry<'noticias'>) => `/noticias/${n.id}/`;
export const newsUrl = (n: CollectionEntry<'news'>) => `/en/news/${n.id}/`;
export const notiziaUrl = (n: CollectionEntry<'notizie'>) => `/it/notizie/${n.id}/`;

/** Utilidades que funcionan para las tres colecciones. */
export const postIsEn = (n: Post) => n.collection === 'news';
export const postUrl = (n: Post) => (n.collection === 'news' ? newsUrl(n) : n.collection === 'notizie' ? notiziaUrl(n) : noticiaUrl(n));
export const postDate = (n: Post) => (n.collection === 'news' ? dateEn(n.data.date) : n.collection === 'notizie' ? dataIt(n.data.date) : fecha(n.data.date));
export const postCategory = (n: Post) => (n.collection === 'news' ? CATEGORIES_EN : n.collection === 'notizie' ? CATEGORIE_IT : CATEGORIAS)[n.data.category];
