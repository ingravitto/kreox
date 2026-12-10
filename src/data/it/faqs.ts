// FAQ in italiano. Stessi dati e calcoli di src/data/faqs.ts (solo traduzione, nessun dato nuovo).
import { PRODUCTOS, M2_POR_NIVELADOR, MORTERO_KG_M2_MM } from '../site';

const n100 = Math.ceil(100 / M2_POR_NIVELADOR);
const num = (n: number) => n.toLocaleString('it-IT');

export const FAQ_PIKO_IT = [
  { q: 'Il PIKO va bene per il massetto in anidrite?', a: 'Sì. Il PIKO va bene sia per l’autolivellante cementizio sia per quello in anidrite. Lo pianti nel pannello, prendi la quota col laser, regoli l’anello e pompi il massetto fino all’anello.' },
  {
    q: 'Cos’è il PIKO di KREOX?',
    a: 'È un livellatore per massetto autolivellante che si pianta nel pannello isolante del riscaldamento a pavimento. Il suo anello regolabile segna la quota finita del massetto. Sostituisce il classico treppiede in acciaio.',
  },
  {
    q: 'Quanti PIKO servono per metro quadro?',
    a: `Si consiglia circa un PIKO per m². Per 100 m² servono circa ${n100} livellatori: una scatola da ${PRODUCTOS.piko.caja} pezzi copre circa ${PRODUCTOS.piko.caja * M2_POR_NIVELADOR} m².`,
  },
  {
    q: 'Il PIKO è riutilizzabile?',
    a: 'Sì. Si toglie dopo il getto, si lava con acqua e, siccome non arrugginisce, serve per tanti cantieri. Se la rondella si consuma, cambi solo quel pezzo.',
  },
  {
    q: 'Funziona con qualsiasi laser?',
    a: 'Sì, va bene sia con il laser normale sia con il laser con ricevitore.',
  },
  {
    q: 'Perché è meglio di un treppiede in acciaio?',
    a: `Pesa circa ${PRODUCTOS.piko.pesoG} g contro circa 1 kg del treppiede, non arrugginisce e si posa piantandolo nel pannello isolante. In più ogni pezzo costa meno.`,
  },
  {
    q: 'Che misure ha il PIKO?',
    a: `Secondo il disegno del produttore: ${PRODUCTOS.piko.medidas.altoMm} mm di stelo più ${PRODUCTOS.piko.medidas.puntaMm} mm di punta, base di ${PRODUCTOS.piko.medidas.baseMm} mm di diametro, stelo da ${PRODUCTOS.piko.medidas.fusteMm} mm e rondella da ${PRODUCTOS.piko.medidas.arandelaMm} mm.`,
  },
  {
    q: 'Dove viene prodotto il PIKO?',
    a: 'Lo progetta e lo produce in Spagna KREOX, specialista in prodotti per chi posa il massetto autolivellante. È un prodotto brevettato.',
  },
];

export const FAQ_UNIVERSAL_IT = [
  { q: 'Di che materiale è l’anello metallico della base?', a: 'Di acciaio zincato (elettrozincato). Ha un sottile strato di zinco che protegge l’acciaio dalla ruggine. Per questo ora è color argento; prima era nero. Si vende anche come ricambio.' },
  { q: 'Il Livellatore Universale va bene per massetti in anidrite?', a: 'Sì. Va bene per massetto autolivellante cementizio e in anidrite. Lo appoggi sul fondo, regoli l’anello sulla linea del laser e versi fino all’anello.' },
  {
    q: 'A cosa serve il Livellatore Universale di KREOX?',
    a: 'Segna la quota finita del massetto autolivellante nei massetti di livellamento su qualsiasi fondo, al posto del treppiede in acciaio. Si appoggia sulla sua base piatta, senza piantarlo.',
  },
  {
    q: 'Quanti livellatori mi servono?',
    a: `Circa uno per m². Per 100 m² servono circa ${n100} livellatori; ogni scatola contiene ${PRODUCTOS.universal.caja} pezzi.`,
  },
  {
    q: 'Si può riutilizzare?',
    a: 'Sì. Si toglie, si lava e si riusa. Se un pezzo si consuma (base, anello metallico o rondella) cambi solo quel pezzo.',
  },
  {
    q: 'Che misure ha il Livellatore Universale?',
    a: `Secondo il disegno del produttore: stelo da ${PRODUCTOS.universal.medidas.altoMm} mm su una base alta ${PRODUCTOS.universal.medidas.baseAltoMm} mm e di ${PRODUCTOS.universal.medidas.baseMm} mm di diametro, con rondella da ${PRODUCTOS.universal.medidas.arandelaMm} mm.`,
  },
  {
    q: 'Che differenza c’è con il PIKO?',
    a: 'Il PIKO ha la punta e si pianta nel pannello isolante del riscaldamento a pavimento. Il Livellatore Universale ha la base piatta e si appoggia su superfici dure: è pensato per i massetti su solaio o su pavimento esistente.',
  },
  {
    q: 'Quali migliorie ha il Livellatore Universale attuale?',
    a: 'Base rinforzata, più dura e resistente durante la presa, e anello con additivo in fibra in un nuovo colore più visibile in cantiere. Tutte le migliorie sono state provate in cantieri veri prima di uscire.',
  },
];

export const FAQ_NIVELACION_IT = [
  { q: 'Cos’è un sistema di livellamento per massetto autolivellante?', a: 'Sono livellatori che si distribuiscono sul pavimento prima del getto. Ognuno ha un anello che si regola col laser e segna fin dove arriva il massetto. Serve a controllare lo spessore e ottenere una superficie uniforme.' },
  { q: 'Treppiedi, piedini o livellatori per massetto: è la stessa cosa?', a: 'In cantiere li chiamano in tanti modi: treppiedi di livellamento, piedini, punti di quota o livellatori per massetto. Servono tutti a segnare la quota finita prima di versare il massetto autolivellante. PIKO e Livellatore Universale sono livellatori in plastica che fanno lo stesso lavoro senza il peso e la ruggine del treppiede in acciaio.' },
  { q: 'Che differenza c’è tra PIKO e Livellatore Universale?', a: 'Il PIKO ha la punta e si pianta nel pannello isolante del riscaldamento a pavimento. Il Livellatore Universale ha la base piatta e si appoggia su superfici dure: è pensato per i massetti su solaio o su pavimento esistente.' },
  { q: 'Quanti livellatori servono per m²?', a: `Si consiglia circa un livellatore per m². Per 100 m², circa ${n100} livellatori.` },
  { q: 'Perché non usare treppiedi in acciaio?', a: 'Pesano circa 1 kg l’uno, arrugginiscono e si puliscono male. In più bisogna appoggiare bene le tre gambe. I livellatori KREOX pesano tra 20 e 250 g, non arrugginiscono e si posano in pochi secondi.' },
  { q: 'Sono riutilizzabili?', a: 'Sì. Si tolgono dopo il getto, si lavano e si riusano. I pezzi che si consumano (rondella, base e anello metallico) si vendono come ricambio.' },
  { q: 'Dove vengono prodotti?', a: 'In Spagna, nel nostro stabilimento. I livellatori KREOX per massetto autolivellante sono prodotti brevettati.' },
];

export const FAQ_CALCULADORA_IT = [
  { q: 'Quanti livellatori per massetto autolivellante servono per m²?', a: `Come riferimento, KREOX consiglia circa un livellatore per m². Per 100 m² sono circa ${n100} livellatori.` },
  { q: 'Quanti m² copre una scatola di PIKO?', a: `Una scatola contiene ${PRODUCTOS.piko.caja} PIKO, abbastanza per circa ${PRODUCTOS.piko.caja * M2_POR_NIVELADOR} m² in un unico getto con la densità consigliata.` },
  { q: 'Quanti m² copre una scatola di Livellatori Universali?', a: `Una scatola contiene ${PRODUCTOS.universal.caja} livellatori, abbastanza per circa ${PRODUCTOS.universal.caja * M2_POR_NIVELADOR} m² in un unico getto con la densità consigliata.` },
  { q: 'Quanto massetto autolivellante mi serve?', a: `Come stima indicativa, circa ${String(MORTERO_KG_M2_MM).replace('.', ',')} kg per m² per ogni mm di spessore: 100 m² a 30 mm sono circa ${num(100 * 30 * MORTERO_KG_M2_MM)} kg. La quantità reale dipende dal produttore e dal tipo di massetto: guarda sempre la sua scheda tecnica.` },
  { q: 'Se i livellatori sono riutilizzabili, me ne servono così tanti?', a: 'Te ne servono abbastanza per la superficie che getti in una volta. Poi si tolgono, si lavano e si riusano nel getto o nel cantiere successivo.' },
];

export const FAQ_TRIPODE_IT = [
  { q: 'Cos’è un treppiede di livellamento?', a: 'Un supporto in acciaio con tre gambe e un’asta filettata. Si alza o si abbassa fino alla quota e si versa il massetto fino a quel segno. Il PIKO e il Livellatore Universale di KREOX fanno lo stesso lavoro senza acciaio.' },
  { q: 'Che alternativa c’è ai treppiedi di livellamento?', a: `I livellatori in plastica di KREOX. Il PIKO si pianta nel pannello del riscaldamento a pavimento. Il Livellatore Universale si appoggia su solaio, sottofondo o pavimento vecchio. Si lavora allo stesso modo, prendendo la quota col laser, ma pesano tra ${PRODUCTOS.piko.pesoG} e ${PRODUCTOS.universal.pesoG} g, non arrugginiscono e si lavano con acqua.` },
  { q: 'E i treppiedi in acciaio inox?', a: `Non arrugginiscono, ma restano di metallo, pesano e bisogna appoggiare bene le tre gambe in ogni punto. Il PIKO pesa circa ${PRODUCTOS.piko.pesoG} g e si pianta nel pannello isolante senza attrezzi.` },
  { q: 'Quanti treppiedi o livellatori servono per m²?', a: `Con i livellatori KREOX, uno per m² su una griglia di 1 m: 100 m² sono circa ${n100} livellatori. Il calcolatore del sito ti dà pezzi e scatole zona per zona.` },
  { q: 'Perché i treppiedi di livellamento arrugginiscono?', a: 'Perché sono in acciaio e il massetto ha un pH alcalino. Il contatto continuo con il massetto li corrode, li fa durare meno e li rende difficili da pulire.' },
  { q: 'Quanto peso risparmio con il PIKO rispetto ai treppiedi?', a: `Con un livellatore per m², 100 m² richiedono circa ${n100} livellatori: circa ${num((n100 * PRODUCTOS.tripode.pesoG) / 1000)} kg di treppiedi in acciaio contro circa ${num((n100 * PRODUCTOS.piko.pesoG) / 1000)} kg di PIKO.` },
  { q: 'Il PIKO è preciso quanto un treppiede?', a: 'Sì. Prendi la quota col laser come con il treppiede (normale o con ricevitore) e l’anello del PIKO si regola su quella linea. In più l’anello ti fa da riferimento visivo durante il getto.' },
];
