// Dati in italiano del sistema livellante per piastrelle. Stessi dati di src/data/azulejos.ts (solo traduzione).
import type { TileProduct } from '../azulejos';
import { TILE_PRODUCTS } from '../azulejos';

const img = (slug: string) => TILE_PRODUCTS.find((p) => p.slug === slug)!.img;

const STEPS_SYSTEM = [
  { title: 'Metti il Kalzo distanziatore', text: 'Il Kalzo è fatto per rompersi in modo facile e veloce, sempre nel punto previsto, e la base resta sotto la piastrella.' },
  { title: 'Inserisci la Kuña', text: 'Posa la seconda piastrella, infila la Kuña nella fuga e stringila a mano o con l’Alikates.' },
  { title: 'Scarica la tensione', text: 'Quando la piastrella è a livello conviene darle qualche colpo leggero con il martello di gomma, così non resta in tensione.' },
  { title: 'Togli il sistema', text: 'Quando l’adesivo ha fatto presa, dai un colpo laterale al Kalzo con il martello. La Kuña si riusa e il resto del Kalzo si ricicla.' },
];

/** `slug` è lo slug italiano; `esSlug` collega ogni prodotto alla sua pagina spagnola. */
export const TILE_PRODUCTS_IT: (TileProduct & { esSlug: string })[] = [
  {
    slug: 'kalzo-distanziatore',
    esSlug: 'kalzo-separador',
    name: 'Kalzo distanziatore',
    title: 'Kalzo distanziatore per livellare piastrelle | KREOX',
    description: 'Kalzo distanziatore KREOX: si rompe pulito nel punto previsto ed è compatibile con tutti i cunei in commercio. Fughe da 0,5 a 3 mm. Materiale riciclato.',
    img: img('kalzo-separador'),
    alt: 'Kalzo distanziatori KREOX in vari colori a seconda della fuga',
    intro: 'Progettato e prodotto per posare piastrelle, di piccolo o grande formato, senza dislivelli tra un pezzo e l’altro.',
    body: 'Il Kalzo distanziatore KREOX si rompe in modo facile e veloce, sempre nel punto previsto, e la base resta sotto la piastrella. Altezza e larghezza sono pensate per funzionare con tutti i cunei in commercio.',
    presentacion: ['Sacchetto da 100 pezzi', 'Sacchetto da 300 pezzi'],
    extra: [{ label: 'Fughe', value: 'Kalzo 0,5 · 1,0 · 1,5 · 2,0 · 3,0' }, { label: 'Compatibilità', value: 'Tutti i cunei in commercio' }],
    steps: STEPS_SYSTEM,
  },
  {
    slug: 'kuna-cuneo-livellante',
    esSlug: 'kuna-niveladora',
    name: 'Kuña cuneo livellante',
    title: 'Kuña cuneo livellante per piastrelle da 3 a 15 mm | KREOX',
    description: 'Kuña cuneo livellante KREOX: copre piastrelle da 3 a 15 mm senza spessori ed è più larga per una planarità uniforme tra i pezzi. Riutilizzabile. Prodotta in Spagna.',
    img: img('kuna-niveladora'),
    alt: 'Kuña cuneo livellante KREOX per il sistema livellante per piastrelle',
    intro: 'Novità: la Kuña è più larga. Una volta messa copre più superficie e tiene le piastrelle alla stessa altezza.',
    body: 'Copre spessori di piastrella tra 3 e 15 mm senza spessori aggiuntivi e resta centrata tra le due piastrelle, così stringe in modo uniforme. Si riusa.',
    presentacion: ['Sacchetto da 300 pezzi'],
    extra: [{ label: 'Spessore piastrella', value: 'Da 3 a 15 mm senza spessori' }, { label: 'Riutilizzabile', value: 'Sì' }],
    steps: STEPS_SYSTEM,
  },
  {
    slug: 'kuna-antimacchia',
    esSlug: 'kuna-antimanchas',
    name: 'Kuña antimacchia',
    title: 'Kuña antimacchia per piastrelle chiare | KREOX',
    description: 'Kuña antimacchia KREOX: evita i segni sulle piastrelle senza protezioni. Con aletta, così la pinza non tocca mai la superficie. Piastrelle da 3 a 15 mm.',
    img: img('kuna-antimanchas'),
    alt: 'Kuña antimacchia KREOX con aletta per proteggere le piastrelle chiare',
    intro: 'Progettata per non lasciare segni sulle piastrelle senza bisogno di protezioni.',
    body: 'Copre spessori di piastrella da 3 a 15 mm senza spessori e resta centrata tra le due piastrelle. Grazie all’aletta l’Alikates non tocca la superficie e la pressione si distribuisce in modo uniforme.',
    presentacion: ['Sacchetto da 300 pezzi'],
    extra: [{ label: 'Spessore piastrella', value: 'Da 3 a 15 mm senza spessori' }, { label: 'Aletta', value: 'Pressione uniforme, la pinza non tocca' }],
    steps: STEPS_SYSTEM,
  },
  {
    slug: 'alikates-pinza',
    esSlug: 'alikates',
    name: 'Alikates pinza',
    title: 'Alikates, pinza per sistemi livellanti | KREOX',
    description: 'Alikates KREOX per sistemi livellanti per piastrelle: pressione regolabile sul cuneo per livellare a pavimento e a parete. Pensata per posatori professionisti.',
    img: img('alikates'),
    alt: 'Pinza Alikates KREOX per stringere i cunei livellanti delle piastrelle',
    intro: 'Pensata per rendere più facile la posa di piastrelle sia a pavimento sia a parete.',
    body: 'Progettata per lavorare comodi nei cantieri grandi. Serve a dare alle Kuñas la pressione giusta per livellare bene e lasciare una superficie uniforme.',
    presentacion: ['Pezzo singolo'],
    steps: [
      { title: 'Regola il cursore', text: 'Con la vite a farfalla porta il cursore alla posizione che corrisponde allo spessore della piastrella e stringila bene.' },
      { title: 'Regola la pressione', text: 'Gira la vite in senso orario per spingere di più o in senso antiorario per spingere di meno.' },
      { title: 'Regolazione giusta', text: 'È quella che spinge al massimo sul cuneo senza rompere la base o il distanziatore.' },
    ],
  },
];

// p = prodotti (posizione nell’elenco) a cui si applica ogni domanda; ogni scheda mostra solo le sue.
export const TILE_FAQ_IT: { q: string; a: string; p: number[] }[] = [
  { q: 'Il Kalzo KREOX funziona con i cunei di altre marche?', a: 'Sì. Altezza e larghezza sono pensate per essere compatibili con tutti i cunei in commercio.', p: [0] },
  { q: 'Che spessori di piastrella copre la Kuña cuneo livellante?', a: 'Piastrelle tra 3 e 15 mm senza bisogno di spessori.', p: [1] },
  { q: 'A cosa serve la Kuña antimacchia?', a: 'Evita i segni sulle piastrelle senza usare protezioni. La sua aletta impedisce alla pinza di toccare la superficie e distribuisce la pressione.', p: [2, 3] },
  { q: 'Le Kuñas sono riutilizzabili?', a: 'Sì. La Kuña si riusa e il resto del Kalzo distanziatore si ricicla.', p: [0, 1, 2] },
  { q: 'Di che materiale sono?', a: 'KREOX li produce in Spagna con materiale riciclato.', p: [0, 1, 2, 3] },
];
