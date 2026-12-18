// Idiomas de la web y mapa único de rutas ES ↔ EN ↔ IT.
// Se usa para: <html lang>, hreflang, og:locale, el selector de idioma y las alternativas del sitemap.
// Si se crea una página nueva con versión en inglés o italiano, se añade aquí su pareja.

export type Lang = 'es' | 'en' | 'it';
export const LANGS: Lang[] = ['es', 'en', 'it'];

/** El idioma sale de la URL: todo lo que cuelga de /en/ es inglés y de /it/, italiano. */
export const langFromPath = (path: string): Lang =>
  path === '/en' || path.startsWith('/en/') ? 'en' : path === '/it' || path.startsWith('/it/') ? 'it' : 'es';

const ES_NIV = '/nivelacion-mortero-autonivelante/';
const EN_NIV = '/en/screed-levellers/';
const IT_NIV = '/it/livellatori-massetto/';

/** Rutas de cada idioma, para construir enlaces sin escribir URLs a mano en los componentes. */
export const PATHS = {
  es: {
    home: '/',
    nivelacion: ES_NIV,
    piko: `${ES_NIV}piko/`,
    universal: `${ES_NIV}nivelador-universal/`,
    recambios: `${ES_NIV}recambios/`,
    lamina: `${ES_NIV}lamina-bajo-solera/`,
    banda: `${ES_NIV}banda-perimetral/`,
    barra: `${ES_NIV}barra-de-batir/`,
    adhesivo: `${ES_NIV}nivelador-adhesivo-graduado/`,
    testigo: `${ES_NIV}testigo-adhesivo-graduado/`,
    calculadora: `${ES_NIV}calculadora/`,
    vsTripode: `${ES_NIV}tripodes-de-nivelacion/`,
    noticias: '/noticias/',
    empresa: '/empresa/',
    contacto: '/contacto/',
    faq: '/preguntas-frecuentes/',
    videos: '/videos-de-obra/',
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
    banda: `${EN_NIV}perimeter-edge-strip/`,
    barra: `${EN_NIV}dappling-bar/`,
    adhesivo: `${EN_NIV}adhesive-screed-gauge/`,
    testigo: `${EN_NIV}moisture-test-marker/`,
    calculadora: `${EN_NIV}calculator/`,
    vsTripode: `${EN_NIV}screed-leveller-vs-metal-tripod/`,
    noticias: '/en/news/',
    empresa: '/en/company/',
    contacto: '/en/contact/',
    faq: '/en/faq/',
    videos: '/en/videos/',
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
    banda: `${IT_NIV}fascia-perimetrale/`,
    barra: `${IT_NIV}barra-frangibolle/`,
    adhesivo: `${IT_NIV}livellatore-adesivo-graduato/`,
    testigo: `${IT_NIV}testimone-adesivo-graduato/`,
    calculadora: `${IT_NIV}calcolatore/`,
    vsTripode: `${IT_NIV}treppiedi-per-massetto/`,
    noticias: '/it/notizie/',
    empresa: '/it/azienda/',
    contacto: '/it/contatti/',
    faq: '/it/domande-frequenti/',
    videos: '/it/video/',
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
