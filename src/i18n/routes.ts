// Idiomas de la web y mapa único de rutas ES ↔ EN ↔ IT.
// Se usa para: <html lang>, hreflang, og:locale, el selector de idioma y las alternativas del sitemap.
// Si se crea una página nueva con versión en inglés o italiano, se añade aquí su pareja.

export type Lang = 'es' | 'en' | 'it';
export const LANGS: Lang[] = ['es', 'en', 'it'];

/** El idioma sale de la URL: todo lo que cuelga de /en/ es inglés y de /it/, italiano. */
export const langFromPath = (path: string): Lang =>
  path === '/en' || path.startsWith('/en/') ? 'en' : path === '/it' || path.startsWith('/it/') ? 'it' : 'es';

const ES_NIV = '/nivelacion-mortero-autonivelante/';
const ES_AZU = '/colocacion-azulejos/';
const EN_NIV = '/en/screed-levellers/';
const EN_AZU = '/en/tile-levelling-system/';
const IT_NIV = '/it/livellatori-massetto/';
const IT_AZU = '/it/sistema-livellante-piastrelle/';

/** Rutas de cada idioma, para construir enlaces sin escribir URLs a mano en los componentes. */
export const PATHS = {
  es: {
    home: '/',
    nivelacion: ES_NIV,
    piko: `${ES_NIV}piko/`,
    universal: `${ES_NIV}nivelador-universal/`,
    recambios: `${ES_NIV}recambios/`,
    lamina: `${ES_NIV}lamina-bajo-solera/`,
    calculadora: `${ES_NIV}calculadora/`,
    vsTripode: `${ES_NIV}tripodes-de-nivelacion/`,
    azulejos: ES_AZU,
    kalzo: `${ES_AZU}kalzo-separador/`,
    kunaNiveladora: `${ES_AZU}kuna-niveladora/`,
    kunaAntimanchas: `${ES_AZU}kuna-antimanchas/`,
    alikates: `${ES_AZU}alikates/`,
    noticias: '/noticias/',
    empresa: '/empresa/',
    contacto: '/contacto/',
    faq: '/preguntas-frecuentes/',
    gracias: '/gracias/',
    avisoLegal: '/aviso-legal/',
    privacidad: '/politica-privacidad/',
    cookies: '/politica-cookies/',
  },
  en: {
    home: '/en/',
    nivelacion: EN_NIV,
    piko: `${EN_NIV}insulation-screed-leveller/`,
    universal: `${EN_NIV}universal-screed-leveller/`,
    recambios: `${EN_NIV}spare-parts/`,
    lamina: `${EN_NIV}underslab-polythene-sheet/`,
    calculadora: `${EN_NIV}calculator/`,
    vsTripode: `${EN_NIV}screed-leveller-vs-metal-tripod/`,
    azulejos: EN_AZU,
    kalzo: `${EN_AZU}kalzo-spacer-clip/`,
    kunaNiveladora: `${EN_AZU}kuna-levelling-wedge/`,
    kunaAntimanchas: `${EN_AZU}stain-resistant-kuna-wedge/`,
    alikates: `${EN_AZU}alikates-tile-pliers/`,
    noticias: '/en/news/',
    empresa: '/en/company/',
    contacto: '/en/contact/',
    faq: '/en/faq/',
    gracias: '/en/thank-you/',
    avisoLegal: '/en/legal-notice/',
    privacidad: '/en/privacy-policy/',
    cookies: '/en/cookie-policy/',
  },
  it: {
    home: '/it/',
    nivelacion: IT_NIV,
    piko: `${IT_NIV}piko/`,
    universal: `${IT_NIV}livellatore-universale/`,
    recambios: `${IT_NIV}ricambi/`,
    lamina: `${IT_NIV}telo-polietilene-sotto-massetto/`,
    calculadora: `${IT_NIV}calcolatore/`,
    vsTripode: `${IT_NIV}treppiedi-per-massetto/`,
    azulejos: IT_AZU,
    kalzo: `${IT_AZU}kalzo-distanziatore/`,
    kunaNiveladora: `${IT_AZU}kuna-cuneo-livellante/`,
    kunaAntimanchas: `${IT_AZU}kuna-antimacchia/`,
    alikates: `${IT_AZU}alikates-pinza/`,
    noticias: '/it/notizie/',
    empresa: '/it/azienda/',
    contacto: '/it/contatti/',
    faq: '/it/domande-frequenti/',
    gracias: '/it/grazie/',
    avisoLegal: '/it/note-legali/',
    privacidad: '/it/privacy/',
    cookies: '/it/cookie/',
  },
} as const;

export type PathKey = keyof (typeof PATHS)['es'];

/** Noticias traducidas: slug ES → slug EN (las que no están aquí solo existen en español). */
export const NEWS_PAIRS: [string, string][] = [
  ['como-nivelar-mortero-autonivelante-suelo-radiante', 'how-to-level-liquid-screed-over-underfloor-heating'],
  ['recrecido-mortero-autonivelante-como-marcar-la-cota', 'liquid-screed-how-to-set-the-datum-level'],
  ['sistemas-de-nivelacion-para-mortero-autonivelante', 'screed-levelling-systems'],
  ['nivelar-mortero-anhidrita-sin-tripodes', 'levelling-anhydrite-screed-without-tripods'],
  ['nivelador-universal-anilla-metalica-zincada', 'universal-screed-leveller-zinc-plated-metal-ring'],
  ['cuantos-niveladores-por-metro-cuadrado', 'how-many-screed-levellers-per-square-metre'],
];

/** Noticias en italiano: slug ES → slug IT (solo las guías de nivelación). */
export const NOTIZIE_PAIRS: [string, string][] = [
  ['como-nivelar-mortero-autonivelante-suelo-radiante', 'come-livellare-massetto-autolivellante-riscaldamento-a-pavimento'],
  ['recrecido-mortero-autonivelante-como-marcar-la-cota', 'massetto-autolivellante-come-prendere-la-quota'],
  ['sistemas-de-nivelacion-para-mortero-autonivelante', 'sistemi-di-livellamento-per-massetto-autolivellante'],
  ['nivelar-mortero-anhidrita-sin-tripodes', 'livellare-massetto-in-anidrite-senza-treppiedi'],
  ['nivelador-universal-anilla-metalica-zincada', 'livellatore-universale-anello-metallico-zincato'],
  ['cuantos-niveladores-por-metro-cuadrado', 'quanti-livellatori-per-metro-quadro'],
];

// Grupos de páginas equivalentes (excepto /gracias/, que no se indexa, pero sí se enlaza en el selector).
type Group = Partial<Record<Lang, string>>;
const enOf = new Map(NEWS_PAIRS);
const itOf = new Map(NOTIZIE_PAIRS);
const GROUPS: Group[] = [
  ...(Object.keys(PATHS.es) as PathKey[]).map((k) => ({ es: PATHS.es[k], en: PATHS.en[k], it: PATHS.it[k] })),
  ...[...new Set([...enOf.keys(), ...itOf.keys()])].map((es) => {
    const g: Group = { es: `/noticias/${es}/` };
    if (enOf.has(es)) g.en = `/en/news/${enOf.get(es)}/`;
    if (itOf.has(es)) g.it = `/it/notizie/${itOf.get(es)}/`;
    return g;
  }),
];
const BY_PATH = new Map<string, Group>();
for (const g of GROUPS) for (const p of Object.values(g)) BY_PATH.set(p!, g);

/** Versiones de una página en cada idioma (solo las que existen). */
export function alternates(path: string): Partial<Record<Lang, string>> {
  return BY_PATH.get(path) ?? { [langFromPath(path)]: path };
}

/** Página equivalente en otro idioma; si no existe, la portada de ese idioma. */
export function counterpart(path: string, to: Lang): string {
  return alternates(path)[to] ?? PATHS[to].home;
}
