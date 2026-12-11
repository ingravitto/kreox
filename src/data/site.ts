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
    'Especialistas en productos para aplicadores de mortero autonivelante: niveladores PIKO y Nivelador Universal, fabricados en España, y un sistema para la colocación de azulejos.',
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
export type Interes = 'piko' | 'universal' | 'recambios' | 'nivelacion' | 'azulejos' | 'general';
const WA_MSG: Record<Lang, Record<Interes, string>> = {
  es: {
    piko: 'Hola, quiero información sobre el PIKO para suelo radiante.',
    universal: 'Hola, quiero información sobre el Nivelador Universal para recrecidos.',
    recambios: 'Hola, quiero información sobre los recambios para PIKO y Nivelador Universal.',
    nivelacion: 'Hola, quiero información sobre los niveladores KREOX para mortero autonivelante.',
    azulejos: 'Hola, quiero información sobre el sistema KREOX para colocar azulejos.',
    general: 'Hola, quiero información sobre los niveladores KREOX.',
  },
  en: {
    piko: 'Hello, I would like information about the Insulation Screed Leveller for underfloor heating.',
    universal: 'Hello, I would like information about the Universal Screed Leveller for screeds.',
    recambios: 'Hello, I would like information about spare parts for the Insulation and Universal Screed Levellers.',
    nivelacion: 'Hello, I would like information about KREOX screed levellers.',
    azulejos: 'Hello, I would like information about the KREOX tile levelling system.',
    general: 'Hello, I would like information about KREOX levellers.',
  },
  it: {
    piko: 'Buongiorno, vorrei informazioni sul PIKO per riscaldamento a pavimento.',
    universal: 'Buongiorno, vorrei informazioni sul Livellatore Universale per massetti.',
    recambios: 'Buongiorno, vorrei informazioni sui ricambi per PIKO e Livellatore Universale.',
    nivelacion: 'Buongiorno, vorrei informazioni sui livellatori KREOX per massetto autolivellante.',
    azulejos: 'Buongiorno, vorrei informazioni sul sistema KREOX per la posa di piastrelle.',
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
export const AZULEJOS = '/colocacion-azulejos/';

// Menú principal. "Productos" abre un panel con una columna por línea (nivelación primero) y la calculadora.
// Para añadir un producto basta con sumarlo a su grupo: el panel crece en columnas, no en altura.
/** Elemento del panel de productos. `section` agrupa los elementos seguidos con un subtítulo;
 *  `soon` = producto anunciado sin ficha todavía (sin enlace, con la etiqueta "Próximamente"). */
export type NavItem = { label: string; href?: string; note?: string; section?: string; soon?: boolean };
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
          { section: 'Niveladores', label: 'PIKO', href: `${NIVELACION}piko/`, note: 'Plástico · suelo radiante, 20 g, sustituye al trípode' },
          { section: 'Niveladores', label: 'Nivelador Universal', href: `${NIVELACION}nivelador-universal/`, note: 'Plástico · recrecidos, base plana para cualquier superficie' },
          { section: 'Niveladores', label: 'Repuestos y accesorios', href: `${NIVELACION}recambios/`, note: 'Cambia solo la pieza gastada' },
          { section: 'Obra', label: 'Banda perimetral', soon: true, note: 'Por modelo' },
          { section: 'Obra', label: 'Retenidas', soon: true, note: 'Por modelo' },
          { section: 'Obra', label: 'Lámina bajo solera', href: `${NIVELACION}lamina-bajo-solera/`, note: 'Impermeabilización de soleras' },
          { section: 'Herramienta y consumibles', label: 'Barras de batir', soon: true },
        ],
      },
      {
        label: 'Colocación de azulejos',
        href: AZULEJOS,
        children: [
          { label: 'Kalzo Separador', href: `${AZULEJOS}kalzo-separador/` },
          { label: 'Kuña Niveladora', href: `${AZULEJOS}kuna-niveladora/` },
          { label: 'Kuña Antimanchas', href: `${AZULEJOS}kuna-antimanchas/` },
          { label: 'Alikates', href: `${AZULEJOS}alikates/` },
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
const EN_AZU = '/en/tile-levelling-system/';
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
          { section: 'Screed levellers', label: 'Insulation Screed Leveller', href: `${EN_NIV}insulation-screed-leveller/`, note: 'Plastic · underfloor heating, 20 g, replaces the metal tripod' },
          { section: 'Screed levellers', label: 'Universal Screed Leveller', href: `${EN_NIV}universal-screed-leveller/`, note: 'Plastic · screeds, flat base for any surface' },
          { section: 'Screed levellers', label: 'Spare parts and accessories', href: `${EN_NIV}spare-parts/`, note: 'Replace only the worn part' },
          { section: 'On site', label: 'Perimeter edge strip', soon: true, note: 'By model' },
          { section: 'On site', label: 'Underslab polythene sheet', href: `${EN_NIV}underslab-polythene-sheet/`, note: 'Slab waterproofing' },
          { section: 'Tools and consumables', label: 'Mixing paddles', soon: true },
        ],
      },
      {
        label: 'Tile levelling system',
        href: EN_AZU,
        children: [
          { label: 'Kalzo spacer clip', href: `${EN_AZU}kalzo-spacer-clip/` },
          { label: 'Kuña levelling wedge', href: `${EN_AZU}kuna-levelling-wedge/` },
          { label: 'Stain-resistant Kuña', href: `${EN_AZU}stain-resistant-kuna-wedge/` },
          { label: 'Alikates tile pliers', href: `${EN_AZU}alikates-tile-pliers/` },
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
const IT_AZU = '/it/sistema-livellante-piastrelle/';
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
          { section: 'Livellatori', label: 'PIKO', href: `${IT_NIV}piko/`, note: 'Plastica · riscaldamento a pavimento, 20 g, sostituisce il treppiede' },
          { section: 'Livellatori', label: 'Livellatore Universale', href: `${IT_NIV}livellatore-universale/`, note: 'Plastica · massetti, base piatta per qualsiasi fondo' },
          { section: 'Livellatori', label: 'Ricambi e accessori', href: `${IT_NIV}ricambi/`, note: 'Cambi solo il pezzo consumato' },
          { section: 'Cantiere', label: 'Fascia perimetrale', soon: true, note: 'Per modello' },
          { section: 'Cantiere', label: 'Telo in polietilene', href: `${IT_NIV}telo-polietilene-sotto-massetto/`, note: 'Impermeabilizzazione sotto il massetto' },
          { section: 'Attrezzi e consumabili', label: 'Fruste miscelatrici', soon: true },
        ],
      },
      {
        label: 'Posa di piastrelle',
        href: IT_AZU,
        children: [
          { label: 'Kalzo distanziatore', href: `${IT_AZU}kalzo-distanziatore/` },
          { label: 'Kuña cuneo livellante', href: `${IT_AZU}kuna-cuneo-livellante/` },
          { label: 'Kuña antimacchia', href: `${IT_AZU}kuna-antimacchia/` },
          { label: 'Alikates pinza', href: `${IT_AZU}alikates-pinza/` },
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
