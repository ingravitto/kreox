// Fichas PROVISIONALES (Juan, 18/12/2026: «mételo conforme está en la web del chapiste y ya lo cambiaremos»).
// Los datos técnicos salen de productos equivalentes de la competencia (La Boutique du Chapiste) y están
// pendientes de que KREOX confirme los suyos (TAR-0059 y TAR-0082). Sin fotos propias todavía.
// Cuando lleguen los datos reales, se cambian aquí y en las tres lenguas a la vez.
import type { Lang } from '../i18n/routes';

export type FichaKey = 'banda' | 'barra' | 'adhesivo' | 'testigo';
type Txt = {
  name: string; eyebrow: string; title: string; accent: string; lead: string; crumb: string;
  seoTitle: string; description: string; note: string;
  specs: [string, string][];
  usesTitle: string; uses: string[];
  stepsTitle: string; steps: string[];
};
export const FICHAS: Record<FichaKey, { interes: 'nivelacion'; section: { es: string; en: string; it: string } } & Record<Lang, Txt>> = {
  banda: {
    interes: 'nivelacion',
    section: { es: 'Obra', en: 'On site', it: 'Cantiere' },
    es: {
      name: 'Banda perimetral acústica', crumb: 'Banda perimetral', eyebrow: 'Obra · perímetro', title: 'Banda perimetral', accent: 'acústica',
      lead: 'Va contra la pared antes del vertido y separa la solera de los muros, para que el autonivelante no transmita ruido ni se agriete al dilatar.',
      seoTitle: 'Banda perimetral acústica para autonivelante | KREOX',
      description: 'Banda perimetral de espuma con faldón adhesivo para mortero autonivelante de cemento o anhidrita: 8 mm de grosor, 100 mm de alto, rollos de 40 m.',
      note: 'Espuma con faldón adhesivo',
      specs: [['Grosor', '8 mm'], ['Altura', '100 mm'], ['Rollo', '40 m lineales'], ['Material', 'Espuma resiliente con film protector'], ['Faldón', 'Adhesivo y reforzado'], ['Morteros', 'Autonivelante de cemento y de anhidrita']],
      usesTitle: 'Para qué sirve', uses: ['Desolidariza la solera de muros, pilares y tubos.', 'Corta los puentes acústicos en el perímetro.', 'El faldón se pega a la lámina y no deja pasar la lechada.', 'No se pudre ni le afecta la humedad.'],
      stepsTitle: 'Cómo se coloca', steps: ['Extiende la lámina acústica en el suelo.', 'Coloca la banda contra la pared, bien apretada en esquinas y pasos de tubos.', 'Quita el protector del faldón y pégalo sobre la lámina.', 'Si hace falta, sujétala arriba con una grapa y vierte.'],
    },
    en: {
      name: 'Acoustic perimeter edge strip', crumb: 'Perimeter edge strip', eyebrow: 'On site · perimeter', title: 'Acoustic perimeter', accent: 'edge strip',
      lead: 'Fixed against the wall before the pour, it separates the screed from the walls so the liquid screed does not carry sound or crack as it moves.',
      seoTitle: 'Acoustic perimeter edge strip for liquid screed | KREOX',
      description: 'Foam perimeter edge strip with adhesive skirt for cement and anhydrite liquid screed: 8 mm thick, 100 mm high, 40 m rolls.',
      note: 'Foam strip with adhesive skirt',
      specs: [['Thickness', '8 mm'], ['Height', '100 mm'], ['Roll', '40 linear metres'], ['Material', 'Resilient foam with protective film'], ['Skirt', 'Adhesive, reinforced'], ['Screeds', 'Cement and anhydrite liquid screed']],
      usesTitle: 'What it does', uses: ['Isolates the screed from walls, columns and pipes.', 'Breaks acoustic bridges at the perimeter.', 'The skirt sticks to the membrane and keeps laitance out.', 'Rot-proof and unaffected by moisture.'],
      stepsTitle: 'How to fit it', steps: ['Lay the acoustic membrane on the floor.', 'Fit the strip against the wall, pressed into corners and around pipes.', 'Peel the skirt backing and stick it to the membrane.', 'Add a staple at the top if needed, then pour.'],
    },
    it: {
      name: 'Fascia perimetrale acustica', crumb: 'Fascia perimetrale', eyebrow: 'Cantiere · perimetro', title: 'Fascia perimetrale', accent: 'acustica',
      lead: 'Si mette contro il muro prima del getto e separa il massetto dalle pareti, così l’autolivellante non trasmette rumore e non si crepa con le dilatazioni.',
      seoTitle: 'Fascia perimetrale acustica per massetto autolivellante | KREOX',
      description: 'Fascia perimetrale in schiuma con bandella adesiva per massetto autolivellante cementizio o in anidrite: spessore 8 mm, altezza 100 mm, rotoli da 40 m.',
      note: 'Schiuma con bandella adesiva',
      specs: [['Spessore', '8 mm'], ['Altezza', '100 mm'], ['Rotolo', '40 m lineari'], ['Materiale', 'Schiuma resiliente con film protettivo'], ['Bandella', 'Adesiva e rinforzata'], ['Massetti', 'Autolivellante cementizio e in anidrite']],
      usesTitle: 'A cosa serve', uses: ['Desolidarizza il massetto da muri, pilastri e tubi.', 'Interrompe i ponti acustici sul perimetro.', 'La bandella si incolla al telo e non lascia passare il latte di cemento.', 'Imputrescibile e resistente all’umidità.'],
      stepsTitle: 'Come si posa', steps: ['Stendi il materassino acustico sul sottofondo.', 'Posa la fascia contro il muro, ben premuta negli angoli e attorno ai tubi.', 'Togli la protezione della bandella e incollala sul telo.', 'Se serve, fissala in alto con una graffetta e fai il getto.'],
    },
  },
  barra: {
    interes: 'nivelacion',
    section: { es: 'Herramienta y consumibles', en: 'Tools and consumables', it: 'Attrezzi e consumabili' },
    es: {
      name: 'Barra de batir de aluminio', crumb: 'Barra de batir', eyebrow: 'Herramienta', title: 'Barra de batir', accent: 'de aluminio',
      lead: 'Se pasa por el autonivelante recién vertido para sacarle el aire y dejar la superficie uniforme. Ligera, desmontable y con dos asas.',
      seoTitle: 'Barra de batir de aluminio para autonivelante | KREOX',
      description: 'Barra de batir de aluminio de Ø50 mm para quitar el aire del mortero autonivelante de cemento o anhidrita: 0,80, 1,50 y 2 m, desmontable y con dos asas.',
      note: 'Aluminio Ø50 mm · 0,80 a 2 m',
      specs: [['Diámetro', 'Ø50 mm'], ['Largos', '0,80 m · 1,50 m · 2,00 m'], ['Material', 'Aluminio'], ['Asas', 'Dos, ergonómicas'], ['Montaje', 'Desmontable'], ['Morteros', 'Autonivelante de cemento y de anhidrita']],
      usesTitle: 'Qué largo elegir', uses: ['0,80 m: rincones, pasillos y baños.', '1,50 m y 2 m: superficies grandes.', 'Otros largos, bajo pedido.'],
      stepsTitle: 'Cómo se usa', steps: ['Empieza a batir en cuanto viertes.', 'Da pasadas regulares en las dos direcciones, sin apretar.', 'Termina antes de que el mortero empiece a tirar.', 'Limpia la barra con agua al acabar.'],
    },
    en: {
      name: 'Aluminium dappling bar', crumb: 'Dappling bar', eyebrow: 'Tools', title: 'Aluminium', accent: 'dappling bar',
      lead: 'Run through freshly poured liquid screed to release trapped air and leave an even surface. Light, demountable and with two handles.',
      seoTitle: 'Aluminium dappling bar for liquid screed | KREOX',
      description: 'Ø50 mm aluminium dappling bar to release air from cement and anhydrite liquid screed: 0.80, 1.50 and 2 m, demountable, two handles.',
      note: 'Aluminium Ø50 mm · 0.80 to 2 m',
      specs: [['Diameter', 'Ø50 mm'], ['Lengths', '0.80 m · 1.50 m · 2.00 m'], ['Material', 'Aluminium'], ['Handles', 'Two, ergonomic'], ['Assembly', 'Demountable'], ['Screeds', 'Cement and anhydrite liquid screed']],
      usesTitle: 'Which length', uses: ['0.80 m: corners, corridors and bathrooms.', '1.50 m and 2 m: large areas.', 'Other lengths on request.'],
      stepsTitle: 'How to use it', steps: ['Start dappling as soon as you pour.', 'Make regular passes in both directions without pressing down.', 'Finish before the screed starts to set.', 'Rinse the bar with water when you are done.'],
    },
    it: {
      name: 'Barra frangibolle in alluminio', crumb: 'Barra frangibolle', eyebrow: 'Attrezzi', title: 'Barra frangibolle', accent: 'in alluminio',
      lead: 'Si passa nel massetto autolivellante appena gettato per far uscire l’aria e lasciare la superficie uniforme. Leggera, smontabile e con due impugnature.',
      seoTitle: 'Barra frangibolle in alluminio per massetto autolivellante | KREOX',
      description: 'Barra frangibolle in alluminio Ø50 mm per togliere l’aria dal massetto autolivellante cementizio o in anidrite: 0,80, 1,50 e 2 m, smontabile, due impugnature.',
      note: 'Alluminio Ø50 mm · da 0,80 a 2 m',
      specs: [['Diametro', 'Ø50 mm'], ['Lunghezze', '0,80 m · 1,50 m · 2,00 m'], ['Materiale', 'Alluminio'], ['Impugnature', 'Due, ergonomiche'], ['Montaggio', 'Smontabile'], ['Massetti', 'Autolivellante cementizio e in anidrite']],
      usesTitle: 'Quale lunghezza', uses: ['0,80 m: angoli, corridoi e bagni.', '1,50 m e 2 m: grandi superfici.', 'Altre lunghezze su richiesta.'],
      stepsTitle: 'Come si usa', steps: ['Inizia appena finisci il getto.', 'Passate regolari nei due sensi, senza premere.', 'Finisci prima che il massetto inizi a tirare.', 'Sciacqua la barra con acqua alla fine.'],
    },
  },
  adhesivo: {
    interes: 'nivelacion',
    section: { es: 'Niveladores', en: 'Screed levellers', it: 'Livellatori' },
    es: {
      name: 'Nivelador adhesivo graduado', crumb: 'Nivelador adhesivo', eyebrow: 'Niveladores · poco espesor', title: 'Nivelador adhesivo', accent: 'graduado',
      lead: 'Para recrecidos de poco espesor donde no cabe un nivelador con base: lo cortas a la cota, lo pegas al soporte y viertes. Sin taladrar.',
      seoTitle: 'Nivelador adhesivo graduado para poco espesor | KREOX',
      description: 'Nivelador adhesivo graduado de 100 mm para autonivelante de poco espesor: se corta a la cota con tijera y se pega al soporte, sin taladrar. Caja de 200.',
      note: 'Poco espesor · se pega, sin taladrar',
      specs: [['Altura', '100 mm'], ['Material', 'Plástico técnico'], ['Fijación', 'Adhesivo integrado'], ['Graduación', 'Numerada'], ['Uso', 'Un solo uso'], ['Caja', '200 unidades']],
      usesTitle: 'Cuándo usarlo', uses: ['Recrecidos finos donde un nivelador con base no cabe.', 'Soportes que no se pueden taladrar.', 'Obras donde quieres colocar rápido y sin herramienta.'],
      stepsTitle: 'Cómo se coloca', steps: ['Tira el láser y marca la cota en el nivelador.', 'Córtalo con tijera por la marca.', 'Quita el film y pégalo sobre soporte limpio, seco y sin polvo.', 'Repártelos por la superficie, comprueba que han agarrado y vierte.'],
    },
    en: {
      name: 'Adhesive graduated screed gauge', crumb: 'Adhesive screed gauge', eyebrow: 'Screed levellers · thin screeds', title: 'Adhesive graduated', accent: 'screed gauge',
      lead: 'For thin screeds where a leveller with a base will not fit: cut it to datum height, stick it to the substrate and pour. No drilling.',
      seoTitle: 'Adhesive graduated screed gauge for thin screeds | KREOX',
      description: '100 mm adhesive graduated gauge for thin liquid screeds: cut it to datum height with scissors and stick it to the substrate, no drilling. Box of 200.',
      note: 'Thin screeds · stick-on, no drilling',
      specs: [['Height', '100 mm'], ['Material', 'Technical plastic'], ['Fixing', 'Built-in adhesive'], ['Graduation', 'Numbered'], ['Use', 'Single use'], ['Box', '200 pcs']],
      usesTitle: 'When to use it', uses: ['Thin screeds where a leveller with a base will not fit.', 'Substrates that cannot be drilled.', 'Jobs where you want to set out fast, with no tools.'],
      stepsTitle: 'How to fit it', steps: ['Check the datum with the laser and mark it on the gauge.', 'Cut it at the mark with scissors.', 'Peel the film and stick it to a clean, dry, dust-free substrate.', 'Spread them across the area, check they have stuck, then pour.'],
    },
    it: {
      name: 'Livellatore adesivo graduato', crumb: 'Livellatore adesivo', eyebrow: 'Livellatori · basso spessore', title: 'Livellatore adesivo', accent: 'graduato',
      lead: 'Per massetti di basso spessore dove un livellatore con base non entra: lo tagli alla quota, lo incolli al sottofondo e fai il getto. Senza forare.',
      seoTitle: 'Livellatore adesivo graduato per basso spessore | KREOX',
      description: 'Livellatore adesivo graduato da 100 mm per massetto autolivellante di basso spessore: si taglia alla quota con le forbici e si incolla, senza forare. Scatola da 200.',
      note: 'Basso spessore · si incolla, senza forare',
      specs: [['Altezza', '100 mm'], ['Materiale', 'Plastica tecnica'], ['Fissaggio', 'Adesivo integrato'], ['Graduazione', 'Numerata'], ['Uso', 'Monouso'], ['Scatola', '200 pz']],
      usesTitle: 'Quando usarlo', uses: ['Massetti sottili dove un livellatore con base non entra.', 'Sottofondi che non si possono forare.', 'Cantieri dove vuoi posare in fretta e senza attrezzi.'],
      stepsTitle: 'Come si posa', steps: ['Prendi la quota col laser e segnala sul livellatore.', 'Taglialo con le forbici sul segno.', 'Togli il film e incollalo su sottofondo pulito, asciutto e senza polvere.', 'Distribuiscili sulla superficie, controlla che abbiano fatto presa e fai il getto.'],
    },
  },
  testigo: {
    interes: 'nivelacion',
    section: { es: 'Niveladores', en: 'Screed levellers', it: 'Livellatori' },
    es: {
      name: 'Testigo adhesivo graduado', crumb: 'Testigo adhesivo', eyebrow: 'Niveladores · control de humedad', title: 'Testigo adhesivo', accent: 'graduado',
      lead: 'Controla la altura durante el vertido y deja marcado dónde tomar la muestra de humedad, sin riesgo de romper los tubos del suelo radiante.',
      seoTitle: 'Testigo adhesivo graduado para autonivelante | KREOX',
      description: 'Testigo adhesivo graduado de 130 mm, cada 1 cm, para controlar la altura del autonivelante y marcar los puntos de humedad. Flexible e irrompible. Caja de 100.',
      note: 'Altura y puntos de humedad',
      specs: [['Altura', '130 mm'], ['Graduación', 'Cada 1 cm'], ['Material', 'Plástico flexible e irrompible'], ['Fijación', 'Adhesivo integrado'], ['Morteros', 'Autonivelante de cemento y de anhidrita'], ['Caja', '100 unidades']],
      usesTitle: 'Para qué sirve', uses: ['Ver la altura del mortero mientras viertes.', 'Dejar marcado el punto donde se medirá la humedad.', 'Tomar la muestra sin tocar los tubos del suelo radiante.'],
      stepsTitle: 'Cómo se coloca', steps: ['Reparte los testigos por la superficie.', 'Pégalos sobre soporte limpio y seco.', 'Vierte hasta que el testigo quede en parte sumergido.'],
    },
    en: {
      name: 'Adhesive moisture-test marker', crumb: 'Moisture-test marker', eyebrow: 'Screed levellers · moisture testing', title: 'Adhesive moisture-test', accent: 'marker',
      lead: 'Check screed depth during the pour and mark where the moisture sample will be taken, with no risk of hitting the underfloor heating pipes.',
      seoTitle: 'Adhesive graduated moisture-test marker for screed | KREOX',
      description: '130 mm adhesive marker graduated every 1 cm to check liquid screed depth and mark moisture-test points. Flexible and unbreakable. Box of 100.',
      note: 'Depth and moisture-test points',
      specs: [['Height', '130 mm'], ['Graduation', 'Every 1 cm'], ['Material', 'Flexible, unbreakable plastic'], ['Fixing', 'Built-in adhesive'], ['Screeds', 'Cement and anhydrite liquid screed'], ['Box', '100 pcs']],
      usesTitle: 'What it does', uses: ['Shows screed depth while you pour.', 'Marks the spot where moisture will be measured.', 'Lets you take the sample without touching the UFH pipes.'],
      stepsTitle: 'How to fit it', steps: ['Spread the markers across the area.', 'Stick them to a clean, dry substrate.', 'Pour until the marker is partly submerged.'],
    },
    it: {
      name: 'Testimone adesivo graduato', crumb: 'Testimone adesivo', eyebrow: 'Livellatori · prova di umidità', title: 'Testimone adesivo', accent: 'graduato',
      lead: 'Controlla l’altezza durante il getto e lascia segnato dove prelevare il campione per l’umidità, senza rischio di rompere i tubi del riscaldamento a pavimento.',
      seoTitle: 'Testimone adesivo graduato per massetto autolivellante | KREOX',
      description: 'Testimone adesivo da 130 mm graduato ogni 1 cm per controllare l’altezza del massetto autolivellante e segnare i punti di prova umidità. Scatola da 100.',
      note: 'Altezza e punti di prova umidità',
      specs: [['Altezza', '130 mm'], ['Graduazione', 'Ogni 1 cm'], ['Materiale', 'Plastica flessibile e infrangibile'], ['Fissaggio', 'Adesivo integrato'], ['Massetti', 'Autolivellante cementizio e in anidrite'], ['Scatola', '100 pz']],
      usesTitle: 'A cosa serve', uses: ['Vedere l’altezza del massetto mentre getti.', 'Lasciare segnato il punto dove si misurerà l’umidità.', 'Prelevare il campione senza toccare i tubi del riscaldamento.'],
      stepsTitle: 'Come si posa', steps: ['Distribuisci i testimoni sulla superficie.', 'Incollali su sottofondo pulito e asciutto.', 'Fai il getto finché il testimone resta in parte immerso.'],
    },
  },
};
