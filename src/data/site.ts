// Datos únicos de la empresa: se usan en cabecera, pie, schema, llms.txt y páginas legales.
// Si cambia un teléfono o un email, se cambia SOLO aquí.
import type { Lang } from '../i18n/routes';

export const SITE = {
  url: 'https://kreox.es',
  name: 'KREOX',
  legalName: 'KREOX 2026 S.L.',
  cif: 'B05956453',
  tagline: 'Sistemas de nivelación para mortero autonivelante',
  description:
    'Especialistas en productos para aplicadores de mortero autonivelante: niveladores PIKO y Nivelador Universal, recambios y accesorios para la obra, fabricados en España.',
  phone: '+34 611 87 50 47',
  phoneHref: 'tel:+34611875047',
  email: 'comercial@kreox.es',
  emailExport: 'export@kreox.es',
  address: {
    street: 'C/ Virgen de la Esperanza, 5',
    postalCode: '03440',
    city: 'Ibi',
    region: 'Alicante',
    country: 'ES',
  },
  social: {
    youtube: 'https://www.youtube.com/@KreoxSistemasdeNivelacion',
    linkedin: 'https://www.linkedin.com/company/kreox/',
    instagram: 'https://www.instagram.com/kreox.es/',
    tiktok: 'https://www.tiktok.com/@kreox.es',
  },
  whatsapp: `https://api.whatsapp.com/send?phone=34611875047&text=${encodeURIComponent('Hola, quiero información sobre los niveladores KREOX.')}`,
  whatsappDisplay: '+34 611 87 50 47',
} as const;

const WA_BASE = 'https://api.whatsapp.com/send?phone=34611875047&text=';
/** Interés de la consulta: personaliza el mensaje ya escrito de WhatsApp según la página. */
export type Interes = 'piko' | 'universal' | 'recambios' | 'nivelacion' | 'general';
const WA_MSG: Record<Lang, Record<Interes, string>> = {
  es: {
    piko: 'Hola, quiero información sobre el PIKO para suelo radiante.',
    universal: 'Hola, quiero información sobre el Nivelador Universal para recrecidos.',
    recambios: 'Hola, quiero información sobre los recambios para PIKO y Nivelador Universal.',
    nivelacion: 'Hola, quiero información sobre los niveladores KREOX para mortero autonivelante.',
    general: 'Hola, quiero información sobre los niveladores KREOX.',
  },
  en: {
    piko: 'Hello, I would like information about the Insulation Screed Leveller for underfloor heating.',
    universal: 'Hello, I would like information about the Universal Screed Leveller for screeds.',
    recambios: 'Hello, I would like information about spare parts for the Insulation and Universal Screed Levellers.',
    nivelacion: 'Hello, I would like information about KREOX screed levellers.',
    general: 'Hello, I would like information about KREOX levellers.',
  },
  it: {
    piko: 'Buongiorno, vorrei informazioni sul PIKO per riscaldamento a pavimento.',
    universal: 'Buongiorno, vorrei informazioni sul Livellatore Universale per massetti.',
    recambios: 'Buongiorno, vorrei informazioni sui ricambi per PIKO e Livellatore Universale.',
    nivelacion: 'Buongiorno, vorrei informazioni sui livellatori KREOX per massetto autolivellante.',
    general: 'Buongiorno, vorrei informazioni sui livellatori KREOX.',
  },
};
/** Contacto principal de la web: WhatsApp con un mensaje ya escrito según el producto y el idioma. */
export function waConsulta(interes: Interes = 'general', lang: Lang = 'es') {
  return WA_BASE + encodeURIComponent(WA_MSG[lang][interes]);
}
/** Enlace general de WhatsApp con el mensaje en el idioma de la página. */
export const waInfo = (lang: Lang = 'es') => waConsulta('general', lang);

export const NIVELACION = '/nivelacion-mortero-autonivelante/';

// Menú principal. "Productos" abre un panel con la línea de aplicación de mortero y la calculadora.
// Para añadir un producto basta con sumarlo a su grupo: el panel crece en columnas, no en altura.
/** Elemento del panel de productos. `section` agrupa los elementos seguidos con un subtítulo;
 *  `section` = categoría del árbol de productos; `sub` = subcategoría dentro de ella (opcional).
 *  `soon` = producto anunciado sin ficha todavía (sin enlace, con la etiqueta "Próximamente"). */
export type NavItem = { label: string; href?: string; note?: string; section?: string; sub?: string; soon?: boolean };
export type NavGroup = { label: string; href: string; highlight?: boolean; children: NavItem[] };
export type Nav = {
  products: { label: string; seeAll: string; groups: NavGroup[]; tool: { label: string; note: string; cta: string; href: string } };
  links: { label: string; href: string }[];
};

export const NAV: Nav = {
  products: {
    label: 'Productos',
    seeAll: 'Ver toda la gama',
    groups: [
      {
        label: 'Aplicación de mortero',
        href: NIVELACION,
        highlight: true,
        children: [
          { section: 'Niveladores', sub: 'Plástico', label: 'PIKO', href: `${NIVELACION}piko/`, note: 'Suelo radiante, 20 g, sustituye al trípode' },
          { section: 'Niveladores', sub: 'Plástico', label: 'Nivelador Universal', href: `${NIVELACION}nivelador-universal/`, note: 'Recrecidos, base plana para cualquier superficie' },
          { section: 'Niveladores', sub: 'Plástico', label: 'Nivelador adhesivo graduado', href: `${NIVELACION}nivelador-adhesivo-graduado/`, note: 'Poco espesor · se pega, sin taladrar' },
          { section: 'Niveladores', sub: 'Plástico', label: 'Testigo adhesivo graduado', href: `${NIVELACION}testigo-adhesivo-graduado/`, note: 'Altura y puntos de humedad' },
          { section: 'Niveladores', sub: 'Accesorios y repuestos', label: 'Recambios', href: `${NIVELACION}recambios/`, note: 'Cambia solo la pieza gastada' },
          { section: 'Banda perimetral', label: 'Banda perimetral acústica', href: `${NIVELACION}banda-perimetral/`, note: 'Espuma con faldón adhesivo' },
          { section: 'Retenidas', label: 'Retenidas', soon: true, note: 'Por modelo' },
          { section: 'Lámina bajo solera', label: 'Lámina de polietileno', href: `${NIVELACION}lamina-bajo-solera/`, note: 'Impermeabilización de soleras' },
          { section: 'Herramientas', sub: 'Barras de batir', label: 'Barra de batir de aluminio', href: `${NIVELACION}barra-de-batir/`, note: 'Ø50 mm · 0,80 a 2 m' },
        ],
      },
    ],
    tool: { label: 'Calculadora de niveladores', note: '¿Cuántos necesito para mi obra?', cta: 'Calcular', href: `${NIVELACION}calculadora/` },
  },
  links: [
    { label: 'Noticias', href: '/noticias/' },
    { label: 'Empresa', href: '/empresa/' },
    { label: 'Ayuda', href: '/preguntas-frecuentes/' },
    { label: 'Contacto', href: '/contacto/' },
  ],
};

const EN_NIV = '/en/screed-levellers/';
export const NAV_EN: Nav = {
  products: {
    label: 'Products',
    seeAll: 'See the full range',
    groups: [
      {
        label: 'Screed application',
        href: EN_NIV,
        highlight: true,
        children: [
          { section: 'Screed levellers', sub: 'Plastic', label: 'Insulation Screed Leveller', href: `${EN_NIV}insulation-screed-leveller/`, note: 'Underfloor heating, 20 g, replaces the metal tripod' },
          { section: 'Screed levellers', sub: 'Plastic', label: 'Universal Screed Leveller', href: `${EN_NIV}universal-screed-leveller/`, note: 'Screeds, flat base for any surface' },
          { section: 'Screed levellers', sub: 'Plastic', label: 'Adhesive screed gauge', href: `${EN_NIV}adhesive-screed-gauge/`, note: 'Thin screeds · stick-on, no drilling' },
          { section: 'Screed levellers', sub: 'Plastic', label: 'Moisture-test marker', href: `${EN_NIV}moisture-test-marker/`, note: 'Depth and moisture-test points' },
          { section: 'Screed levellers', sub: 'Accessories and spare parts', label: 'Spare parts', href: `${EN_NIV}spare-parts/`, note: 'Replace only the worn part' },
          { section: 'Perimeter edge strip', label: 'Acoustic perimeter edge strip', href: `${EN_NIV}perimeter-edge-strip/`, note: 'Foam strip with adhesive skirt' },
          { section: 'Underslab sheet', label: 'Polythene sheet', href: `${EN_NIV}underslab-polythene-sheet/`, note: 'Slab waterproofing' },
          { section: 'Tools', sub: 'Dappling bars', label: 'Aluminium dappling bar', href: `${EN_NIV}dappling-bar/`, note: 'Ø50 mm · 0.80 to 2 m' },
        ],
      },
    ],
    tool: { label: 'Leveller calculator', note: 'How many do I need for my job?', cta: 'Calculate', href: `${EN_NIV}calculator/` },
  },
  links: [
    { label: 'News', href: '/en/news/' },
    { label: 'Company', href: '/en/company/' },
    { label: 'FAQ', href: '/en/faq/' },
    { label: 'Contact', href: '/en/contact/' },
  ],
};

const IT_NIV = '/it/livellatori-massetto/';
export const NAV_IT: Nav = {
  products: {
    label: 'Prodotti',
    seeAll: 'Vedi tutta la gamma',
    groups: [
      {
        label: 'Posa del massetto',
        href: IT_NIV,
        highlight: true,
        children: [
          { section: 'Livellatori', sub: 'Plastica', label: 'PIKO', href: `${IT_NIV}piko/`, note: 'Riscaldamento a pavimento, 20 g, sostituisce il treppiede' },
          { section: 'Livellatori', sub: 'Plastica', label: 'Livellatore Universale', href: `${IT_NIV}livellatore-universale/`, note: 'Massetti, base piatta per qualsiasi fondo' },
          { section: 'Livellatori', sub: 'Plastica', label: 'Livellatore adesivo graduato', href: `${IT_NIV}livellatore-adesivo-graduato/`, note: 'Basso spessore · si incolla, senza forare' },
          { section: 'Livellatori', sub: 'Plastica', label: 'Testimone adesivo graduato', href: `${IT_NIV}testimone-adesivo-graduato/`, note: 'Altezza e punti di prova umidità' },
          { section: 'Livellatori', sub: 'Accessori e ricambi', label: 'Ricambi', href: `${IT_NIV}ricambi/`, note: 'Cambi solo il pezzo consumato' },
          { section: 'Fascia perimetrale', label: 'Fascia perimetrale acustica', href: `${IT_NIV}fascia-perimetrale/`, note: 'Schiuma con bandella adesiva' },
          { section: 'Telo sotto massetto', label: 'Telo in polietilene', href: `${IT_NIV}telo-polietilene-sotto-massetto/`, note: 'Impermeabilizzazione sotto il massetto' },
          { section: 'Attrezzi', sub: 'Barre frangibolle', label: 'Barra frangibolle in alluminio', href: `${IT_NIV}barra-frangibolle/`, note: 'Ø50 mm · da 0,80 a 2 m' },
        ],
      },
    ],
    tool: { label: 'Calcolatore di livellatori', note: 'Quanti me ne servono?', cta: 'Calcola', href: `${IT_NIV}calcolatore/` },
  },
  links: [
    { label: 'Notizie', href: '/it/notizie/' },
    { label: 'Azienda', href: '/it/azienda/' },
    { label: 'Aiuto', href: '/it/domande-frequenti/' },
    { label: 'Contatti', href: '/it/contatti/' },
  ],
};

/** Menú de cada idioma. */
export const NAVS: Record<Lang, Nav> = { es: NAV, en: NAV_EN, it: NAV_IT };

// Densidad de KREOX (la de su calculadora oficial, calculadora.kreox.es): un nivelador por m²,
// repartidos en cuadrícula de 1 m. La calculadora cuenta por zona: ceil(ancho / 1 m) × ceil(largo / 1 m).
export const M2_POR_NIVELADOR = 1;
export const SEPARACION_M = 1;
// Consumo orientativo de mortero autonivelante que usa la calculadora oficial: 1,8 kg por m² y mm de espesor.
export const MORTERO_KG_M2_MM = 1.8;

// Datos de producto (los que KREOX publica). Lo no publicado queda fuera, no se inventa.
export const PRODUCTOS = {
  piko: {
    nombre: 'PIKO',
    nombreCompleto: 'PIKO · Nivelador Aislamiento 1',
    url: `${NIVELACION}piko/`,
    uso: 'Suelo radiante sobre placa de aislamiento',
    fijacion: 'Se clava en el aislamiento',
    // Confirmado por KREOX: sirve para autonivelante de cemento y de anhidrita.
    morteros: 'Autonivelante de cemento o de anhidrita',
    pesoG: 20,
    caja: 100,
    medidas: { altoMm: 152, puntaMm: 24, baseMm: 50, fusteMm: 20, arandelaMm: 48 },
  },
  universal: {
    nombre: 'Nivelador Universal',
    nombreCompleto: 'Nivelador Recrecido Universal',
    url: `${NIVELACION}nivelador-universal/`,
    uso: 'Recrecidos sobre cualquier superficie',
    fijacion: 'Se apoya sobre su base plana',
    // Novedad (dic. 2026, confirmado por KREOX): la anilla metálica de la base pasa de negra a zincada (electrocincado), color plata.
    anillaMetalica: 'Acero zincado (electrocincado), color plata',
    morteros: 'Autonivelante de cemento o de anhidrita',
    pesoG: 250,
    caja: 40,
    medidas: { altoMm: 142, baseAltoMm: 15, baseMm: 87, fusteMm: 20, arandelaMm: 48 },
  },
  tripode: { pesoG: 1000 },
} as const;
