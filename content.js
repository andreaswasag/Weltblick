/* Weltblick · Módulo 1 · datos del curso (archivo único de contenido) */
window.WB = {
meta: {
  app: 'Weltblick',
  version: 'm1.0',
  module: 'Módulo 1',
  moduleTitle: 'Identidad, origen y residencia',
  moduleGoal: 'Al terminar este bloque vas a poder presentarte, decir de dónde venís, dónde vivís, qué idiomas hablás y cómo es tu familia, en situaciones informales y formales.'
},
days: [

/* ─────────────────────────── DÍA 1 ─────────────────────────── */
{
  id: 'd1', n: 1, title: 'Wer bist du?', es: '¿Quién sos?', minutes: 28,
  goal: 'Presentarte con tu nombre, en registro informal y formal, y reconocer cómo cambia el verbo alemán en cada persona.',
  can: ['Decir cómo te llamás y preguntarlo.', 'Distinguir du (vos) de Sie (usted).', 'Leer una tarjeta de presentación sencilla.'],
  steps: [
    {
      type: 'situation', title: 'La puerta del curso', minutes: 3,
      blocks: [
        { t: 'p', h: 'Berlín, 8:55', p: 'Puerta de un aula pequeña. Ana te ve llegar con una lista en la mano y te sonríe. Todavía no hablás alemán, y no hace falta: mirá el diálogo y escuchá el audio.' },
        { t: 'dialog', who: 'Ana', lines: [
          { de: 'Hallo! Guten Morgen. Ich heiße Ana. Und du? Wie heißt du?', read: 'jálo! gúuten mórgen. ij jáise ána. unt du? vi jáist du?', es: '¡Hola! Buenos días. Me llamo Ana. ¿Y vos? ¿Cómo te llamás?' },
          { who: 'Andreas', de: 'Ich heiße Andreas.', read: 'ij jáise andréas.', es: 'Me llamo Andreas.' },
          { de: 'Freut mich, Andreas. Willkommen!', read: 'froits mij, andréas. vilkómen!', es: 'Mucho gusto, Andreas. ¡Bienvenido!' }
        ]},
        { t: 'note', h: 'Dos palabras que vas a usar todo el tiempo', p: 'du = vos (informal). Sie = usted (formal, con personas mayores o desconocidas en contextos serios). En alemán el trato se elige; no es solo cortesía, cambia el verbo.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: «me llamo» no es «ich heiße»', minutes: 6,
      blocks: [
        { t: 'p', p: 'En español decimos «me llamo», con un pronombre que vuelve sobre mí. El alemán dice literalmente «yo me-llamo» con un solo verbo: heißen. No hay pronombre reflexivo. La buena noticia: con tres formas ya te presentás.' },
        { t: 'table', head: ['Español', 'Alemán', 'Lectura', 'Quién'], rows: [
          ['me llamo', 'ich heiße', 'ij jáise', 'yo'],
          ['te llamás', 'du heißt', 'du jáist', 'vos (informal)'],
          ['se llama', 'er / sie heißt', 'eer / zii jáist', 'él / ella'],
          ['se llama (usted)', 'Sie heißen', 'zii jáisen', 'usted (formal)']
        ]},
        { t: 'rule', h: 'La terminación hace el trabajo', p: 'ich heiße → -e · du heißt → -st (aquí se come la s: heißt) · Sie heißen → -en. El pronombre ich puede desaparecer si el verbo ya lo dice.' },
        { t: 'p', p: 'También sirve «Ich bin …» para decir tu nombre: <b>Ich bin Andreas</b> es tan correcto como <b>Ich heiße Andreas</b>. La diferencia es de costumbre, no de gramática.' },
        { t: 'warn', h: 'Ojo con la pregunta', p: 'En alemán el verbo va segundo, también en las preguntas con palabra interrogativa: <b>Wie heißt du?</b> (literal: «Cómo te-llamás vos»). Nunca «Du heißt wie?».' }
      ],
      exercises: [
        { id: 'd1g1', skill: 'lesen', kind: 'choice', q: 'Vos te presentás a alguien de tu edad en un curso. ¿Qué decís?', options: ['Ich heiße Marta.', 'Ich heißen Marta.', 'Du heißt Marta.'], answer: 0, why: 'Para «yo» la forma es ich heiße, con -e.' },
        { id: 'd1g2', skill: 'lesen', kind: 'choice', q: 'La profesora te pregunta en registro formal. ¿Qué escuchás?', options: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie heiße ich?'], answer: 1, why: 'Con Sie el verbo toma -en: heißen Sie.' },
        { id: 'd1g3', skill: 'schreiben', kind: 'fill', q: 'Completá la forma que falta.', sentence: 'Du ___ Ana?', answers: ['heißt', 'heisst'], hint: 'heißen', why: 'du heißt: la terminación -st pierde la s porque la raíz ya termina en ß/s.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras para entrar', minutes: 6,
      items: [
        { de: 'Hallo', read: 'jálo', es: 'hola', ex_de: 'Hallo, ich bin Ana.', ex_es: 'Hola, soy Ana.' },
        { de: 'Guten Tag', read: 'gúuten taak', es: 'buen día (formal)', ex_de: 'Guten Tag, Frau Weber.', ex_es: 'Buen día, señora Weber.' },
        { de: 'ich heiße', read: 'ij jáise', es: 'me llamo', ex_de: 'Ich heiße Andreas.', ex_es: 'Me llamo Andreas.' },
        { de: 'ich bin', read: 'ij bin', es: 'soy / estoy', ex_de: 'Ich bin Andreas.', ex_es: 'Soy Andreas.' },
        { de: 'Wie heißt du?', read: 'vi jáist du', es: '¿cómo te llamás?', ex_de: 'Wie heißt du? — Ich heiße Ana.', ex_es: '¿Cómo te llamás? — Me llamo Ana.' },
        { de: 'Wie heißen Sie?', read: 'vi jáisen zii', es: '¿cómo se llama usted?', ex_de: 'Guten Tag, wie heißen Sie?', ex_es: 'Buen día, ¿cómo se llama usted?' },
        { de: 'der Name', read: 'der náme', es: 'el nombre', ex_de: 'Mein Name ist Farfan.', ex_es: 'Mi nombre es Farfan.' },
        { de: 'der Vorname', read: 'der fórname', es: 'el nombre de pila', ex_de: 'Mein Vorname ist Andreas.', ex_es: 'Mi nombre de pila es Andreas.' },
        { de: 'der Nachname', read: 'der nájname', es: 'el apellido', ex_de: 'Mein Nachname ist Farfan.', ex_es: 'Mi apellido es Farfan.' },
        { de: 'Freut mich', read: 'froits mij', es: 'mucho gusto', ex_de: 'Freut mich, Ana!', ex_es: '¡Mucho gusto, Ana!' }
      ],
      exercises: [
        { id: 'd1v1', skill: 'lesen', kind: 'choice', q: 'En un formulario te piden «Vorname». ¿Qué va ahí?', options: ['Tu apellido', 'Tu nombre de pila', 'Tu ciudad'], answer: 1, why: 'Vorname = nombre de pila; Nachname = apellido.' },
        { id: 'd1v2', skill: 'schreiben', kind: 'fill', q: 'Completá con la palabra alemana.', sentence: '___ mich, Ana! (mucho gusto)', answers: ['freut'], hint: 'Freut mich', why: 'Freut mich es la fórmula fija para «mucho gusto».' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: ei, ß y sch', minutes: 4,
      blocks: [
        { t: 'p', p: 'Tres sonidos deciden si te entienden en la primera frase. Escuchá cada uno y repetí en voz alta. No hace falta micrófono: el oído y la boca hacen el trabajo.' }
      ],
      items: [
        { de: 'ich heiße', read: 'ij jáise', tip: 'ei se lee «ai». La ß suena como una s fuerte: «jái-se».' },
        { de: 'heißen', read: 'jáisen', tip: 'La ß es una s larga, nunca «sss» explosiva. Es la misma palabra, más lenta.' },
        { de: 'Freut mich', read: 'froits mij', tip: 'eu se lee «oi». La ch final de mich es suave, como una j muy liviana: «mij».' },
        { de: 'tschüss', read: 'chus', tip: 'tsch se lee como la «ch» argentina de «chau». Despedida informal.' }
      ]
    },
    {
      type: 'listen', title: 'Hören: tres personas en la puerta', minutes: 4,
      script: [
        { who: 'Ana', de: 'Guten Morgen! Ich heiße Ana Weber.', es: '¡Buenos días! Me llamo Ana Weber.' },
        { who: 'Bruno', de: 'Hallo. Ich bin Bruno.', es: 'Hola. Soy Bruno.' },
        { who: 'Ana', de: 'Freut mich, Bruno. Wie heißen Sie?', es: 'Mucho gusto, Bruno. ¿Cómo se llama usted?' },
        { who: 'Bruno', de: 'Bruno Keller.', es: 'Bruno Keller.' }
      ],
      exercises: [
        { id: 'd1h1', skill: 'hoeren', kind: 'choice', q: '¿Cómo se llama la mujer?', options: ['Ana Weber', 'Bruno Keller', 'Ana Keller'], answer: 0, why: 'Ella dice «Ich heiße Ana Weber».' },
        { id: 'd1h2', skill: 'hoeren', kind: 'choice', q: '¿Cómo lo trata Ana a Bruno?', options: ['Informal (du)', 'Formal (Sie)', 'No se puede saber'], answer: 1, why: 'Ana dice «Wie heißen Sie?»: registro formal.' }
      ]
    },
    {
      type: 'read', title: 'Lesen: tres tarjetas', minutes: 3,
      blocks: [
        { t: 'table', head: ['Tarjeta', 'Dice'], rows: [
          ['1', 'Ana Weber · Vorname: Ana · Nachname: Weber · Stadt: Berlin'],
          ['2', 'Bruno Keller · Vorname: Bruno · Nachname: Keller · Stadt: Wien'],
          ['3', 'Marta Silva · Vorname: Marta · Nachname: Silva · Stadt: Salta']
        ]}
      ],
      exercises: [
        { id: 'd1r1', skill: 'lesen', kind: 'choice', q: '¿Cuál es el apellido de Bruno?', options: ['Bruno', 'Keller', 'Wien'], answer: 1, why: 'Nachname = apellido: Keller.' },
        { id: 'd1r2', skill: 'lesen', kind: 'choice', q: '¿Quién vive en Salta?', options: ['Ana', 'Bruno', 'Marta'], answer: 2, why: 'La tarjeta 3 dice Stadt: Salta.' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tu primera ficha', minutes: 5,
      task: 'Completá la ficha como si te la dieran en la puerta del curso. Escribí en alemán y sin miedo a los errores: se corrige al instante y podés reintentar.',
      fields: [
        { id: 'd1w1', skill: 'schreiben', label: 'Vorname', placeholder: 'tu nombre de pila', answers: ['andreas', 'valentin', 'valentín'], mode: 'name' },
        { id: 'd1w2', skill: 'schreiben', label: 'Nachname', placeholder: 'tu apellido', answers: ['farfan'], mode: 'name' },
        { id: 'd1w3', skill: 'schreiben', label: 'Preséntate en una frase', placeholder: 'Ich heiße …', tokens: ['ich', 'heiße'], model: 'Ich heiße Andreas Farfan.', why: 'La estructura mínima es ich + heiße + nombre.' },
        { id: 'd1w4', skill: 'schreiben', label: 'Saludá formalmente', placeholder: 'Guten …', answers: ['guten tag'], model: 'Guten Tag!' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana', minutes: 5,
      intro: 'Ana te habla. Escribí tu respuesta en alemán, o usá el micrófono si tu navegador lo permite. No hace falta escribir perfecto: se aceptan varias formas.',
      turns: [
        { ana: 'Hallo! Ich heiße Ana. Wie heißt du?', es: '¡Hola! Me llamo Ana. ¿Cómo te llamás?', accept: [['ich heiße'], ['ich bin'], ['mein name ist']], model: 'Ich heiße Andreas.' },
        { ana: 'Freut mich! Wie heißt du mit Nachnamen?', es: '¡Mucho gusto! ¿Cuál es tu apellido?', accept: [['farfan'], ['ich heiße farfan'], ['mein nachname ist']], model: 'Ich heiße Farfan. / Mein Nachname ist Farfan.' },
        { ana: 'Danke. Willkommen im Kurs!', es: 'Gracias. ¡Bienvenido al curso!', accept: [['danke'], ['vielen dank'], ['freut mich'], ['tschüss']], model: 'Danke! Freut mich.' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 1',
    can: ['Decir tu nombre con ich heiße y con ich bin.', 'Preguntar Wie heißt du? y Wie heißen Sie?', 'Reconocer ei, ß y ch al escuchar.'],
    note: 'El repaso de estas palabras vuelve mañana, al empezar el día 2. Es normal olvidar: para eso está el repaso.'
  }
},
/* ─────────────────────────── DÍA 2 ─────────────────────────── */
{
  id: 'd2', n: 2, title: 'Woher kommst du?', es: '¿De dónde sos?', minutes: 30,
  goal: 'Decir de dónde venís y preguntarlo, con la preposición aus y los nombres de países en alemán.',
  can: ['Decir «Ich komme aus …» con tu país.', 'Preguntar Woher kommst du?', 'Distinguir Wo? (dónde) de Woher? (de dónde).'],
  steps: [
    {
      type: 'situation', title: 'La ronda de la primera clase', minutes: 3,
      blocks: [
        { t: 'p', h: 'Aula, 9:05', p: 'Ana pide la ronda de presentación. Cada persona dice su nombre y de dónde viene. Cuando te toca, tenés una frase entera a tu disposición.' },
        { t: 'dialog', who: 'Ana', lines: [
          { de: 'Wir machen eine Runde. Ich komme aus Deutschland. Und du? Woher kommst du?', read: 'vir májen áine rúnde. ij kóme áus dóitshland. unt du? vojéer komst du?', es: 'Hacemos una ronda. Yo vengo de Alemania. ¿Y vos? ¿De dónde sos?' },
          { who: 'Andreas', de: 'Ich komme aus Argentinien.', read: 'ij kóme áus argentiinien.', es: 'Vengo de Argentina.' },
          { de: 'Ah, Argentinien! Und wo wohnst du?', read: 'a, argentiinien! unt voo vóonst du?', es: '¡Ah, Argentina! ¿Y dónde vivís?' }
        ]},
        { t: 'note', h: 'Ya apareció el día 3', p: '«Woher» pregunta el origen; «wo» pregunta el lugar donde estás. Ana usó las dos en dos frases seguidas. Hoy nos quedamos con woher.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: aus + país', minutes: 7,
      blocks: [
        { t: 'p', p: 'En español el origen se dice con «de» o «desde»: soy de Salta, vengo de Argentina. El alemán usa una sola preposición corta, <b>aus</b>, y no se contrae con nada.' },
        { t: 'table', head: ['Español', 'Alemán', 'Lectura'], rows: [
          ['Vengo de Argentina.', 'Ich komme aus Argentinien.', 'ij kóme áus argentiinien'],
          ['¿De dónde venís?', 'Woher kommst du?', 'vojéer komst du'],
          ['¿De dónde viene usted?', 'Woher kommen Sie?', 'vojéer kómen zii'],
          ['Soy de Alemania.', 'Ich bin aus Deutschland.', 'ij bin áus dóitshland']
        ]},
        { t: 'rule', h: 'kommen: el verbo que ya sabés usar', p: 'ich komme · du kommst · er/sie kommt · Sie kommen. Es regular, con una sola comodidad: la raíz termina en -m, así que du kommst lleva una e de apoyo (komm-st).' },
        { t: 'warn', h: 'El país lleva artículo solo a veces', p: 'Casi todos los países van sin artículo: aus Argentinien, aus Deutschland, aus Spanien. Tres excepciones frecuentes llevan artículo femenino: <b>aus der Schweiz</b>, <b>aus der Türkei</b>, <b>aus der Ukraine</b>.' }
      ],
      exercises: [
        { id: 'd2g1', skill: 'schreiben', kind: 'fill', q: 'Completá la preposición.', sentence: 'Ich komme ___ Argentinien.', answers: ['aus'], hint: 'de = aus', why: 'Origen con aus, siempre.' },
        { id: 'd2g2', skill: 'lesen', kind: 'choice', q: '¿Cuál pregunta el origen?', options: ['Wo wohnst du?', 'Woher kommst du?', 'Wie heißt du?'], answer: 1, why: 'Woher = de dónde. Wo = dónde.' },
        { id: 'd2g3', skill: 'schreiben', kind: 'fill', q: 'Completá el verbo.', sentence: 'Woher ___ du?', answers: ['kommst'], hint: 'kommen', why: 'du kommst.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras de origen', minutes: 6,
      items: [
        { de: 'kommen', read: 'kómen', es: 'venir', ex_de: 'Ich komme aus Salta.', ex_es: 'Vengo de Salta.' },
        { de: 'aus', read: 'áus', es: 'de / desde', ex_de: 'Ich komme aus Argentinien.', ex_es: 'Vengo de Argentina.' },
        { de: 'Woher kommst du?', read: 'vojéer komst du', es: '¿de dónde sos?', ex_de: 'Woher kommst du? — Aus Spanien.', ex_es: '¿De dónde sos? — De España.' },
        { de: 'Deutschland', read: 'dóitshland', es: 'Alemania', ex_de: 'Ana kommt aus Deutschland.', ex_es: 'Ana viene de Alemania.' },
        { de: 'Österreich', read: 'ósterraij', es: 'Austria', ex_de: 'Bruno kommt aus Österreich.', ex_es: 'Bruno viene de Austria.' },
        { de: 'die Schweiz', read: 'di shvaits', es: 'Suiza', ex_de: 'Ich komme aus der Schweiz.', ex_es: 'Vengo de Suiza.' },
        { de: 'Spanien', read: 'shpánien', es: 'España', ex_de: 'Wir kommen aus Spanien.', ex_es: 'Venimos de España.' },
        { de: 'Argentinien', read: 'argentiinien', es: 'Argentina', ex_de: 'Ich komme aus Argentinien.', ex_es: 'Vengo de Argentina.' },
        { de: 'das Land', read: 'das lant', es: 'el país', ex_de: 'Argentinien ist ein großes Land.', ex_es: 'Argentina es un país grande.' },
        { de: 'die Stadt', read: 'di shtat', es: 'la ciudad', ex_de: 'Salta ist eine Stadt.', ex_es: 'Salta es una ciudad.' }
      ],
      exercises: [
        { id: 'd2v1', skill: 'lesen', kind: 'choice', q: '¿Cómo se dice «Suiza» en alemán?', options: ['Schweden', 'die Schweiz', 'Österreich'], answer: 1, why: 'die Schweiz, con artículo y sch al inicio.' },
        { id: 'd2v2', skill: 'schreiben', kind: 'fill', q: 'Escribí el país en alemán.', sentence: 'Ich komme aus ___ . (Argentina)', answers: ['argentinien'], hint: 'Argentinien', why: 'Argentinien, con ie final.' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: ch tiene dos caras', minutes: 4,
      blocks: [
        { t: 'p', p: 'La ch alemana no es siempre igual. Después de i y e es suave, casi una j liviana. Después de a, o, u es más áspera, como si rasparas aire. Escuchá el par y repetí.' }
      ],
      items: [
        { de: 'ich', read: 'ij', tip: 'ch suave, en la boca, sin vibrar la garganta.' },
        { de: 'Buch', read: 'buj', tip: 'ch dura, desde la garganta. Es el otro extremo del mismo sonido.' },
        { de: 'Österreich', read: 'ósterraij', tip: 'ö se dice con los labios redondos y la lengua en e: «o» con acento de «e». Cierra con la ch suave.' },
        { de: 'die Schweiz', read: 'di shvaits', tip: 'sch = sh. ei = ai. Una sola sílaba fuerte: «shvaits».' }
      ]
    },
    {
      type: 'listen', title: 'Hören: la ronda completa', minutes: 4,
      script: [
        { who: 'Ana', de: 'Ich komme aus Deutschland. Ich wohne in Berlin.', es: 'Vengo de Alemania. Vivo en Berlín.' },
        { who: 'Bruno', de: 'Ich komme aus Österreich. Ich wohne in Wien.', es: 'Vengo de Austria. Vivo en Viena.' },
        { who: 'Marta', de: 'Ich komme aus Argentinien. Ich wohne in Salta.', es: 'Vengo de Argentina. Vivo en Salta.' },
        { who: 'Ana', de: 'Schön! Drei Länder, drei Städte.', es: '¡Qué bien! Tres países, tres ciudades.' }
      ],
      exercises: [
        { id: 'd2h1', skill: 'hoeren', kind: 'choice', q: '¿Quién viene de Austria?', options: ['Ana', 'Bruno', 'Marta'], answer: 1, why: 'Bruno dice «Ich komme aus Österreich».' },
        { id: 'd2h2', skill: 'hoeren', kind: 'choice', q: '¿En qué ciudad vive Marta?', options: ['Wien', 'Berlin', 'Salta'], answer: 2, why: '«Ich wohne in Salta».' },
        { id: 'd2h3', skill: 'hoeren', kind: 'fill', q: '¿Cuántos países mencionan? (en número)', sentence: '___ Länder', answers: ['drei', '3'], hint: 'drei = tres', why: 'drei Länder: tres países.' }
      ]
    },
    {
      type: 'read', title: 'Lesen: la lista del curso', minutes: 3,
      blocks: [
        { t: 'table', head: ['Name', 'Herkunft', 'Wohnort'], rows: [
          ['Ana Weber', 'Deutschland', 'Berlin'],
          ['Bruno Keller', 'Österreich', 'Wien'],
          ['Marta Silva', 'Argentinien', 'Salta'],
          ['Youcef Amrani', 'Marokko', 'Berlin']
        ]},
        { t: 'note', h: 'Herkunft y Wohnort', p: 'Herkunft = origen. Wohnort = lugar donde vivís. Son dos columnas distintas, y en la vida real también lo son.' }
      ],
      exercises: [
        { id: 'd2r1', skill: 'lesen', kind: 'choice', q: '¿Quién tiene origen y residencia en el mismo país?', options: ['Ana', 'Bruno', 'Youcef'], answer: 0, why: 'Ana: Deutschland y Berlin, los dos en Alemania.' },
        { id: 'd2r2', skill: 'lesen', kind: 'choice', q: '¿Cuántas personas viven en Berlín?', options: ['Una', 'Dos', 'Tres'], answer: 1, why: 'Ana y Youcef.' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tu origen', minutes: 5,
      task: 'Escribí tres frases: de dónde venís, en qué ciudad vivís y una pregunta para otra persona.',
      fields: [
        { id: 'd2w1', skill: 'schreiben', label: 'De dónde venís', placeholder: 'Ich komme aus …', tokens: ['ich', 'komme', 'aus', 'argentinien'], model: 'Ich komme aus Argentinien.', why: 'ich komme aus + país, sin artículo.' },
        { id: 'd2w2', skill: 'schreiben', label: 'Dónde vivís', placeholder: 'Ich wohne in …', tokens: ['ich', 'wohne', 'in', 'salta'], model: 'Ich wohne in Salta.', why: 'Ciudad sin artículo: in Salta.' },
        { id: 'd2w3', skill: 'schreiben', label: 'Preguntale a otra persona', placeholder: 'Woher …?', answers: ['woher kommst du', 'woher kommen sie'], model: 'Woher kommst du?', why: 'El verbo va segundo: woher + kommst + du.' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana', minutes: 5,
      intro: 'Ana quiere saber de dónde venís. Respondé en alemán; el micrófono es opcional.',
      turns: [
        { ana: 'Woher kommst du?', es: '¿De dónde sos?', accept: [['ich komme aus'], ['aus argentinien'], ['komme aus argentinien']], model: 'Ich komme aus Argentinien.' },
        { ana: 'Und in welcher Stadt wohnst du?', es: '¿Y en qué ciudad vivís?', accept: [['ich wohne in'], ['wohne in salta'], ['in salta']], model: 'Ich wohne in Salta.' },
        { ana: 'Salta! Ist das eine große Stadt?', es: '¡Salta! ¿Es una ciudad grande?', accept: [['ja'], ['nein'], ['nicht so groß'], ['es ist'], ['sie ist']], model: 'Ja, aber nicht so groß. / Nein, sie ist klein.' },
        { ana: 'Schön. Und woher kommt deine Familie?', es: 'Qué bien. ¿Y de dónde viene tu familia?', accept: [['meine familie'], ['familie kommt aus'], ['aus argentinien'], ['ich weiß nicht']], model: 'Meine Familie kommt auch aus Argentinien.' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 2',
    can: ['Decir tu país de origen con aus.', 'Preguntar el origen con Woher kommst du?', 'Distinguir wo de woher.', 'Reconocer los dos sonidos de la ch.'],
    note: 'Mañana el repaso mezcla el día 1 y el día 2. Si algo no sale, vuelve más seguido: así funciona el repaso espaciado.'
  }
},
/* ─────────────────────────── DÍA 3 ─────────────────────────── */
{
  id: 'd3', n: 3, title: 'Wo wohnst du?', es: '¿Dónde vivís?', minutes: 30,
  goal: 'Decir dónde vivís, desde cuándo, y escribir una dirección en el orden alemán.',
  can: ['Decir «Ich wohne in …» y «Ich wohne seit …».', 'Preguntar Wo wohnst du?', 'Escribir una dirección con Straße, Hausnummer y Postleitzahl.'],
  steps: [
    {
      type: 'situation', title: 'El formulario de inscripción', minutes: 3,
      blocks: [
        { t: 'p', h: 'Aula, 9:10', p: 'Ana reparte una ficha de inscripción. Hay un campo que en Argentina llenarías sin pensar: la dirección. En Alemania el orden es otro, y si lo escribís mal el correo no llega.' },
        { t: 'dialog', who: 'Ana', lines: [
          { de: 'Wo wohnst du, Andreas?', read: 'voo vóonst du, andréas?', es: '¿Dónde vivís, Andreas?' },
          { who: 'Andreas', de: 'Ich wohne in Salta. In der Calle Mitre.', read: 'ij vóone in sálta. in der kálle mít re.', es: 'Vivo en Salta. En la calle Mitre.' },
          { de: 'Seit wann wohnst du dort?', read: 'zait van vóonst du dort?', es: '¿Desde cuándo vivís ahí?' },
          { who: 'Andreas', de: 'Seit vielen Jahren.', read: 'zait fíilen yáaren.', es: 'Desde hace muchos años.' }
        ]},
        { t: 'note', h: 'Tres preguntas, tres respuestas cortas', p: 'Wo wohnst du? (dónde) · Seit wann wohnst du dort? (desde cuándo) · Wie ist deine Adresse? (cuál es tu dirección). Con estas tres frases llenás cualquier ficha.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: wohnen, in y el orden de la dirección', minutes: 7,
      blocks: [
        { t: 'p', p: 'En español «vivir en» y «estar en» usan la misma preposición. En alemán <b>in</b> sirve para las dos cosas, pero el artículo cambia según el caso. Para ciudades y países sin artículo no hay problema: <b>in Salta</b>, <b>in Argentinien</b>.' },
        { t: 'table', head: ['Español', 'Alemán', 'Lectura'], rows: [
          ['Vivo en Salta.', 'Ich wohne in Salta.', 'ij vóone in sálta'],
          ['¿Dónde vivís?', 'Wo wohnst du?', 'voo vóonst du'],
          ['Vivo en la calle Mitre 245.', 'Ich wohne in der Calle Mitre 245.', 'in der kálle mít re'],
          ['Desde 2019.', 'Seit 2019.', 'zait']
        ]},
        { t: 'rule', h: 'wohnen es regular', p: 'ich wohne · du wohnst · er/sie wohnt · wir wohnen · Sie wohnen. Como kommen, sin sorpresas.' },
        { t: 'table', head: ['Campo', 'Alemán', 'Ejemplo'], rows: [
          ['Calle y número', 'Straße + Hausnummer', 'Mitre-Straße 245'],
          ['Código postal y ciudad', 'Postleitzahl + Stadt', '4400 Salta'],
          ['País', 'Land', 'Argentinien']
        ]},
        { t: 'warn', h: 'El orden se invierte', p: 'En Argentina escribimos «Mitre 245, Salta». En Alemania la ciudad va después del código postal y el número va después de la calle: <b>Mitre-Straße 245, 4400 Salta</b>. En un formulario alemán, respetá ese orden.' }
      ],
      exercises: [
        { id: 'd3g1', skill: 'schreiben', kind: 'fill', q: 'Completá el verbo.', sentence: 'Wo ___ du?', answers: ['wohnst'], hint: 'wohnen', why: 'du wohnst.' },
        { id: 'd3g2', skill: 'lesen', kind: 'choice', q: '¿Cuál es una dirección escrita al estilo alemán?', options: ['Salta, Mitre 245, 4400', 'Mitre-Straße 245, 4400 Salta', '4400 Mitre, Salta 245'], answer: 1, why: 'Calle y número, después código postal y ciudad.' },
        { id: 'd3g3', skill: 'schreiben', kind: 'fill', q: 'Completá la preposición.', sentence: 'Ich wohne ___ Wien.', answers: ['in'], hint: 'en = in', why: 'Ciudad sin artículo: in Wien.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras de vivienda', minutes: 6,
      items: [
        { de: 'wohnen', read: 'vóonen', es: 'vivir, habitar', ex_de: 'Ich wohne in Salta.', ex_es: 'Vivo en Salta.' },
        { de: 'Wo wohnst du?', read: 'voo vóonst du', es: '¿dónde vivís?', ex_de: 'Wo wohnst du? — In Berlin.', ex_es: '¿Dónde vivís? — En Berlín.' },
        { de: 'die Wohnung', read: 'di vóonung', es: 'el departamento', ex_de: 'Meine Wohnung ist klein.', ex_es: 'Mi departamento es chico.' },
        { de: 'das Haus', read: 'das jáus', es: 'la casa', ex_de: 'Das Haus ist alt.', ex_es: 'La casa es vieja.' },
        { de: 'die Straße', read: 'di shtráse', es: 'la calle', ex_de: 'Ich wohne in der Mitre-Straße.', ex_es: 'Vivo en la calle Mitre.' },
        { de: 'die Postleitzahl', read: 'di póstlaitsaal', es: 'el código postal', ex_de: 'Die Postleitzahl ist 4400.', ex_es: 'El código postal es 4400.' },
        { de: 'die Stadt', read: 'di shtat', es: 'la ciudad', ex_de: 'Salta ist eine schöne Stadt.', ex_es: 'Salta es una ciudad linda.' },
        { de: 'seit', read: 'zait', es: 'desde (hace)', ex_de: 'Ich wohne seit 2019 hier.', ex_es: 'Vivo acá desde 2019.' },
        { de: 'hier', read: 'jiir', es: 'acá', ex_de: 'Ich wohne hier.', ex_es: 'Vivo acá.' },
        { de: 'dort', read: 'dort', es: 'allá', ex_de: 'Ich arbeite dort.', ex_es: 'Trabajo allá.' }
      ],
      exercises: [
        { id: 'd3v1', skill: 'lesen', kind: 'choice', q: '¿Qué palabra significa «código postal»?', options: ['die Straße', 'die Postleitzahl', 'die Wohnung'], answer: 1, why: 'Post = correo, Leitzahl = número guía.' },
        { id: 'd3v2', skill: 'schreiben', kind: 'fill', q: 'Escribí «calle» en alemán.', sentence: 'die ___', answers: ['straße', 'strasse'], hint: 'Straße', why: 'Con ß o ss: las dos formas se aceptan.' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: w, ie y st', minutes: 4,
      blocks: [
        { t: 'p', p: 'Tres trampas que hacen que un argentino no lo entiendan. La w alemana no es nuestra w: es una v con los dientes en el labio. La ie es una i larga. La st al inicio suena «sht».' }
      ],
      items: [
        { de: 'wohnen', read: 'vóonen', tip: 'w = v. Nunca «guóunen».' },
        { de: 'wie', read: 'vii', tip: 'ie = i larga, una sola sílaba. No «víe».' },
        { de: 'die Stadt', read: 'di shtat', tip: 'st al inicio = sht. En medio de palabra es st normal.' },
        { de: 'die Straße', read: 'di shtráse', tip: 'sht + r + a larga. La ß cierra con s fuerte.' }
      ]
    },
    {
      type: 'listen', title: 'Hören: una dirección por teléfono', minutes: 4,
      script: [
        { who: 'Ana', de: 'Wie ist deine Adresse?', es: '¿Cuál es tu dirección?' },
        { who: 'Bruno', de: 'Mitre-Straße 245, 4400 Salta.', es: 'Calle Mitre 245, 4400 Salta.' },
        { who: 'Ana', de: 'Entschuldigung, wie bitte? Noch einmal, bitte.', es: 'Perdón, ¿cómo? Otra vez, por favor.' },
        { who: 'Bruno', de: 'M-i-t-r-e, Nummer 245. Vier-vier-null-null Salta.', es: 'M-i-t-r-e, número 245. Cuatro-cuatro-cero-cero Salta.' }
      ],
      exercises: [
        { id: 'd3h1', skill: 'hoeren', kind: 'fill', q: '¿Qué número de calle dice Bruno?', sentence: 'Nummer ___', answers: ['245'], hint: 'tres cifras', why: 'Nummer 245.' },
        { id: 'd3h2', skill: 'hoeren', kind: 'choice', q: '¿Qué hace Bruno cuando Ana no entiende?', options: ['Cambia de tema', 'Deletrea y repite', 'Se va'], answer: 1, why: 'Deletrea la calle y repite los números. Es la estrategia real en la vida diaria.' },
        { id: 'd3h3', skill: 'hoeren', kind: 'choice', q: '¿Qué significa «Noch einmal, bitte»?', options: ['Otra vez, por favor', 'Más despacio, por favor', 'No entiendo'], answer: 0, why: 'Noch einmal = otra vez. La vas a usar mucho.' }
      ]
    },
    {
      type: 'read', title: 'Lesen: la ficha de inscripción', minutes: 3,
      blocks: [
        { t: 'p', p: 'Así se ve una ficha de curso en Alemania. Leela completa antes de responder.' },
        { t: 'table', head: ['Feld', 'Dato'], rows: [
          ['Name', 'Silva, Marta'],
          ['Straße / Hausnummer', 'Mitre-Straße 245'],
          ['Postleitzahl / Stadt', '4400 Salta'],
          ['Land', 'Argentinien'],
          ['Telefon', '0387 225 6865'],
          ['Sprache', 'Spanisch, Deutsch (A1)']
        ]}
      ],
      exercises: [
        { id: 'd3r1', skill: 'lesen', kind: 'choice', q: '¿Cómo se llama la calle?', options: ['Silva', 'Mitre', 'Salta'], answer: 1, why: 'Straße = calle: Mitre-Straße.' },
        { id: 'd3r2', skill: 'lesen', kind: 'choice', q: '¿Qué nivel de alemán declara?', options: ['A1', 'A2', 'B1'], answer: 0, why: 'Deutsch (A1).' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tu dirección', minutes: 5,
      task: 'Llená la ficha con tus datos, en el orden alemán. Si tu calle no tiene nombre alemán, no importa: se escribe igual.',
      fields: [
        { id: 'd3w1', skill: 'schreiben', label: 'Straße und Hausnummer', placeholder: 'Mitre-Straße 245', tokens: ['straße'], mode: 'free', model: 'Mitre-Straße 245' },
        { id: 'd3w2', skill: 'schreiben', label: 'Postleitzahl und Stadt', placeholder: '4400 Salta', tokens: ['salta'], mode: 'free', model: '4400 Salta' },
        { id: 'd3w3', skill: 'schreiben', label: 'Una frase completa', placeholder: 'Ich wohne in …', tokens: ['ich', 'wohne', 'in'], model: 'Ich wohne in Salta.', why: 'ich wohne in + ciudad.' },
        { id: 'd3w4', skill: 'schreiben', label: 'Desde cuándo', placeholder: 'Seit …', tokens: ['seit'], model: 'Seit 2019.' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana', minutes: 5,
      intro: 'Ana llena tu ficha y te pregunta. Contestá en alemán.',
      turns: [
        { ana: 'Wo wohnst du?', es: '¿Dónde vivís?', accept: [['ich wohne in'], ['in salta'], ['wohne in salta']], model: 'Ich wohne in Salta.' },
        { ana: 'Und wie ist deine Adresse?', es: '¿Y cuál es tu dirección?', accept: [['straße'], ['strasse'], ['ich wohne in der'], ['numero'], ['nummer']], model: 'Mitre-Straße 245, 4400 Salta.' },
        { ana: 'Seit wann wohnst du dort?', es: '¿Desde cuándo vivís ahí?', accept: [['seit'], ['viele jahre'], ['zehn jahre'], ['ich weiß nicht']], model: 'Seit vielen Jahren.' },
        { ana: 'Wohnst du in einem Haus oder in einer Wohnung?', es: '¿Vivís en una casa o en un departamento?', accept: [['haus'], ['wohnung'], ['in einem haus'], ['in einer wohnung']], model: 'Ich wohne in einer Wohnung.' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 3',
    can: ['Decir dónde vivís y desde cuándo.', 'Escribir una dirección al estilo alemán.', 'Pronunciar w como v y st inicial como sht.'],
    note: 'Con tres días ya podés presentarte completo: nombre, origen y residencia. Eso es exactamente lo que pide la primera parte de un examen A1.'
  }
},
/* ─────────────────────────── DÍA 4 ─────────────────────────── */
{
  id: 'd4', n: 4, title: 'Wer sind Sie?', es: '¿Quién es usted?', minutes: 32,
  goal: 'Presentarte en registro formal, hablar de tu trabajo y tu edad, y elegir entre du y Sie sin dudar.',
  can: ['Usar Sie con verbos en -en.', 'Decir tu profesión y tu edad.', 'Elegir du o Sie según la situación.'],
  steps: [
    {
      type: 'situation', title: 'En la ventanilla', minutes: 3,
      blocks: [
        { t: 'p', h: 'Oficina, 10:20', p: 'Tenés que anotarte en un curso oficial. Del otro lado del vidrio hay una empleada que no te conoce. Acá no se usa du: se usa Sie, y el verbo cambia.' },
        { t: 'dialog', who: 'Frau Berger', lines: [
          { de: 'Guten Tag. Wie heißen Sie?', read: 'gúuten taak. vi jáisen zii?', es: 'Buen día. ¿Cómo se llama usted?' },
          { who: 'Andreas', de: 'Guten Tag. Ich heiße Andreas Farfan.', read: 'gúuten taak. ij jáise andréas farfán.', es: 'Buen día. Me llamo Andreas Farfan.' },
          { de: 'Und was sind Sie von Beruf?', read: 'unt vas zint zii fon berúuf?', es: '¿Y cuál es su profesión?' },
          { who: 'Andreas', de: 'Ich arbeite im Marketing.', read: 'ij árbaite im márketing.', es: 'Trabajo en marketing.' }
        ]},
        { t: 'note', h: 'Una regla práctica', p: 'Con desconocidos en contextos de trámite, trabajo o comercio formal: Sie. Con gente joven, en un curso, en un bar, en la calle: du. Si dudás, usá Sie: es más fácil pasar de Sie a du que corregir un du mal puesto.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: du y Sie cambian el verbo', minutes: 7,
      blocks: [
        { t: 'p', p: 'En español «usted» usa el verbo de tercera persona: usted vive. En alemán Sie usa la forma de plural, la misma que wir y sie (ellos): <b>Sie wohnen</b>, <b>Sie kommen</b>, <b>Sie heißen</b>. Una sola terminación para todo el registro formal.' },
        { t: 'table', head: ['Informal', 'Formal', 'Lectura'], rows: [
          ['Woher kommst du?', 'Woher kommen Sie?', 'vojéer kómen zii'],
          ['Wo wohnst du?', 'Wo wohnen Sie?', 'voo vóonen zii'],
          ['Wie heißt du?', 'Wie heißen Sie?', 'vi jáisen zii'],
          ['Was machst du?', 'Was machen Sie?', 'vas májen zii']
        ]},
        { t: 'rule', h: 'La profesión va sin artículo', p: 'En español decimos «soy profesor», con o sin artículo. En alemán nunca lleva artículo: <b>Ich bin Lehrer</b>, no «Ich bin ein Lehrer». Lo mismo con la nacionalidad: <b>Ich bin Argentinier</b>.' },
        { t: 'p', p: 'Para la edad se usa el verbo sein, no haben: <b>Ich bin 62 Jahre alt</b> (literal: «soy 62 años viejo»). Y la pregunta es <b>Wie alt bist du?</b> / <b>Wie alt sind Sie?</b>' },
        { t: 'warn', h: 'Correcto no siempre es natural', p: '«Ich bin Lehrer von Beruf» es correcto y muy usado en formularios. En una charla, «Ich arbeite als Lehrer» o simplemente «Ich bin Lehrer» suena más natural. La gramática te da la puerta; el contexto elige cuál abrir.' }
      ],
      exercises: [
        { id: 'd4g1', skill: 'schreiben', kind: 'fill', q: 'Registro formal. Completá el verbo.', sentence: 'Woher ___ Sie?', answers: ['kommen'], hint: 'kommen', why: 'Con Sie el verbo toma -en: kommen Sie.' },
        { id: 'd4g2', skill: 'lesen', kind: 'choice', q: '¿Cuál es correcta?', options: ['Ich bin ein Lehrer.', 'Ich bin Lehrer.', 'Ich bin Lehrerer.'], answer: 1, why: 'La profesión va sin artículo en alemán.' },
        { id: 'd4g3', skill: 'schreiben', kind: 'fill', q: 'Completá con el verbo correcto (ser/estar = sein).', sentence: 'Ich ___ 62 Jahre alt.', answers: ['bin'], hint: 'sein', why: 'La edad se dice con sein: ich bin … Jahre alt.' },
        { id: 'd4g4', skill: 'lesen', kind: 'choice', q: 'Estás en el médico por primera vez. ¿Qué usás?', options: ['du', 'Sie', 'las dos, da igual'], answer: 1, why: 'Contexto formal con desconocido: Sie.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras de trabajo y edad', minutes: 6,
      items: [
        { de: 'der Beruf', read: 'der berúuf', es: 'la profesión', ex_de: 'Was ist Ihr Beruf?', ex_es: '¿Cuál es su profesión?' },
        { de: 'arbeiten', read: 'árbaiten', es: 'trabajar', ex_de: 'Ich arbeite im Marketing.', ex_es: 'Trabajo en marketing.' },
        { de: 'die Arbeit', read: 'di árbeit', es: 'el trabajo', ex_de: 'Die Arbeit macht Spaß.', ex_es: 'El trabajo divierte.' },
        { de: 'der Lehrer', read: 'der léerer', es: 'el profesor', ex_de: 'Er ist Lehrer.', ex_es: 'Él es profesor.' },
        { de: 'die Lehrerin', read: 'di léererin', es: 'la profesora', ex_de: 'Sie ist Lehrerin.', ex_es: 'Ella es profesora.' },
        { de: 'der Student', read: 'der shtudént', es: 'el estudiante', ex_de: 'Ich bin Student.', ex_es: 'Soy estudiante.' },
        { de: 'das Alter', read: 'das álter', es: 'la edad', ex_de: 'Wie ist Ihr Alter?', ex_es: '¿Cuál es su edad?' },
        { de: 'das Jahr', read: 'das yaar', es: 'el año', ex_de: 'Ich bin 62 Jahre alt.', ex_es: 'Tengo 62 años.' },
        { de: 'alt', read: 'alt', es: 'viejo, de edad', ex_de: 'Wie alt bist du?', ex_es: '¿Cuántos años tenés?' },
        { de: 'die Firma', read: 'di fírma', es: 'la empresa', ex_de: 'Ich arbeite in einer kleinen Firma.', ex_es: 'Trabajo en una empresa chica.' }
      ],
      exercises: [
        { id: 'd4v1', skill: 'lesen', kind: 'choice', q: '¿Cuál es el femenino de Lehrer?', options: ['die Lehrer', 'die Lehrerin', 'die Lehrerinen'], answer: 1, why: 'El femenino agrega -in: die Lehrerin.' },
        { id: 'd4v2', skill: 'schreiben', kind: 'fill', q: 'Escribí «trabajar» en infinitivo.', sentence: '___ (trabajar)', answers: ['arbeiten'], hint: 'arbeiten', why: 'arbeiten, con -en final.' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: números y la r del final', minutes: 4,
      blocks: [
        { t: 'p', p: 'Los números vuelven en cada trámite: edad, teléfono, código postal. Y la r final alemana no se pronuncia como la argentina: es un sonido suave, casi una a.' }
      ],
      items: [
        { de: 'zwei', read: 'tsvai', tip: 'z = ts. Dos sílabas no: una sola, «tsvai».' },
        { de: 'drei', read: 'drai', tip: 'dr + ai. La r se apoya en la d.' },
        { de: 'vier', read: 'fiir', tip: 'v = f. La r final es suave, no vibrante.' },
        { de: 'Jahre', read: 'yáare', tip: 'j = y. La h alarga la a: «yáa-re».' },
        { de: 'Lehrer', read: 'léerer', tip: 'La -er final se come: «léera». No «léjrer».' }
      ]
    },
    {
      type: 'listen', title: 'Hören: en la ventanilla', minutes: 4,
      script: [
        { who: 'Frau Berger', de: 'Guten Tag. Wie heißen Sie?', es: 'Buen día. ¿Cómo se llama usted?' },
        { who: 'Andreas', de: 'Ich heiße Andreas Farfan.', es: 'Me llamo Andreas Farfan.' },
        { who: 'Frau Berger', de: 'Und was sind Sie von Beruf?', es: '¿Y cuál es su profesión?' },
        { who: 'Andreas', de: 'Ich arbeite im Marketing. Ich bin 62 Jahre alt.', es: 'Trabajo en marketing. Tengo 62 años.' },
        { who: 'Frau Berger', de: 'Danke. Und wo wohnen Sie?', es: 'Gracias. ¿Y dónde vive usted?' }
      ],
      exercises: [
        { id: 'd4h1', skill: 'hoeren', kind: 'choice', q: '¿Qué registro usa Frau Berger?', options: ['du', 'Sie', 'los dos'], answer: 1, why: '«Wie heißen Sie», «wohnen Sie»: formal.' },
        { id: 'd4h2', skill: 'hoeren', kind: 'choice', q: '¿En qué trabaja Andreas?', options: ['En una escuela', 'En marketing', 'En un banco'], answer: 1, why: '«Ich arbeite im Marketing».' },
        { id: 'd4h3', skill: 'hoeren', kind: 'fill', q: '¿Cuántos años tiene? (número)', sentence: '___ Jahre alt', answers: ['62', 'zweiundsechzig'], hint: 'sesenta y dos', why: '62 = zweiundsechzig, pero alcanza con el número.' }
      ]
    },
    {
      type: 'read', title: 'Lesen: la ficha de la ventanilla', minutes: 3,
      blocks: [
        { t: 'table', head: ['Feld', 'Dato'], rows: [
          ['Name', 'Farfan, Andreas'],
          ['Beruf', 'Marketing'],
          ['Alter', '62 Jahre'],
          ['Sprachen', 'Spanisch, Deutsch (A1), Englisch'],
          ['Anmeldung', 'Kurs A1.2, Montag 18:00']
        ]}
      ],
      exercises: [
        { id: 'd4r1', skill: 'lesen', kind: 'choice', q: '¿Qué curso se anotó?', options: ['A1.1', 'A1.2', 'A2.1'], answer: 1, why: 'Kurs A1.2.' },
        { id: 'd4r2', skill: 'lesen', kind: 'choice', q: '¿Qué día es el curso?', options: ['Lunes', 'Martes', 'Sábado'], answer: 0, why: 'Montag = lunes.' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tu ficha formal', minutes: 6,
      task: 'Ahora la misma ficha, pero escrita por vos. Registro formal, frases cortas, sin artículo delante de la profesión.',
      fields: [
        { id: 'd4w1', skill: 'schreiben', label: 'Tu profesión', placeholder: 'Ich bin … von Beruf.', tokens: ['ich', 'bin', 'beruf'], model: 'Ich bin Marketing-Berater von Beruf.', why: 'Sin artículo: Ich bin Lehrer / Ich bin Marketing-Berater.' },
        { id: 'd4w2', skill: 'schreiben', label: 'Tu edad', placeholder: 'Ich bin … Jahre alt.', tokens: ['ich', 'bin', 'jahre', 'alt'], model: 'Ich bin 62 Jahre alt.', why: 'Edad con sein, no con haben.' },
        { id: 'd4w3', skill: 'schreiben', label: 'Una pregunta formal', placeholder: 'Woher … Sie?', answers: ['woher kommen sie', 'wo wohnen sie', 'wie heißen sie'], model: 'Woher kommen Sie?', why: 'Con Sie el verbo en -en.' },
        { id: 'd4w4', skill: 'schreiben', label: 'Saludo formal de despedida', placeholder: 'Auf …', answers: ['auf wiedersehen'], model: 'Auf Wiedersehen!' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana (registro formal)', minutes: 6,
      intro: 'Ana se pone en modo formal, como en una oficina. Contestá con Sie en la cabeza: tus respuestas también pueden ser formales.',
      turns: [
        { ana: 'Guten Tag. Wie heißen Sie?', es: 'Buen día. ¿Cómo se llama usted?', accept: [['ich heiße'], ['ich bin'], ['mein name ist']], model: 'Ich heiße Andreas Farfan.' },
        { ana: 'Und was sind Sie von Beruf?', es: '¿Y cuál es su profesión?', accept: [['ich bin'], ['ich arbeite'], ['beruf']], model: 'Ich arbeite im Marketing.' },
        { ana: 'Wie alt sind Sie?', es: '¿Cuántos años tiene usted?', accept: [['ich bin'], ['jahre']], model: 'Ich bin 62 Jahre alt.' },
        { ana: 'Danke. Wo wohnen Sie?', es: 'Gracias. ¿Dónde vive usted?', accept: [['ich wohne in'], ['in salta']], model: 'Ich wohne in Salta.' },
        { ana: 'Sehr gut. Auf Wiedersehen!', es: 'Muy bien. ¡Hasta luego!', accept: [['auf wiedersehen'], ['tschüss'], ['danke'], ['wiederhören']], model: 'Auf Wiedersehen!' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 4',
    can: ['Presentarte en registro formal con Sie.', 'Decir tu profesión sin artículo.', 'Decir tu edad con sein.', 'Elegir du o Sie según el contexto.'],
    note: 'El registro no es un adorno: en Alemania elegir mal puede sonar irrespetuoso o demasiado distante. Ya tenés las dos puertas.'
  }
},
/* ─────────────────────────── DÍA 5 ─────────────────────────── */
{
  id: 'd5', n: 5, title: 'Welche Sprachen sprichst du?', es: '¿Qué idiomas hablás?', minutes: 32,
  goal: 'Hablar de los idiomas que hablás y de cuánto los hablás, con el cambio de vocal de sprechen.',
  can: ['Nombrar idiomas en alemán.', 'Decir cuánto hablás algo: ein bisschen, gut, sehr gut.', 'Usar sprechen con su cambio de vocal.'],
  steps: [
    {
      type: 'situation', title: 'La pausa del café', minutes: 3,
      blocks: [
        { t: 'p', h: 'Pausa, 10:45', p: 'Todos salen al pasillo con un café. Bruno te pregunta algo que ya te preguntaron tres veces esta semana. Esta vez podés contestar con más detalle.' },
        { t: 'dialog', who: 'Bruno', lines: [
          { de: 'Welche Sprachen sprichst du?', read: 'vélje shprájen shprijst du?', es: '¿Qué idiomas hablás?' },
          { who: 'Andreas', de: 'Ich spreche Spanisch, Englisch und ein bisschen Deutsch.', read: 'ij shpréje shpánish, énglish unt ain bísjen dóitsh.', es: 'Hablo español, inglés y un poco de alemán.' },
          { de: 'Dein Deutsch ist gut!', read: 'dain dóitsh ist guut!', es: '¡Tu alemán está bien!' },
          { who: 'Andreas', de: 'Danke! Ich lerne jeden Tag.', read: 'dánke! ij lérne yéden taak.', es: '¡Gracias! Aprendo todos los días.' }
        ]},
        { t: 'note', h: 'Una frase que abre puertas', p: '«Ich spreche ein bisschen Deutsch» es la frase más útil de la semana: dice la verdad, muestra esfuerzo y casi siempre recibe un cumplido.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: sprechen cambia de vocal', minutes: 7,
      blocks: [
        { t: 'p', p: 'Algunos verbos alemanes cambian la vocal en la segunda y tercera persona del singular. <b>sprechen</b> pasa de e a i: no decís «du sprechst», decís <b>du sprichst</b>. En español también cambiamos vocales (poder → puedo), así que la idea no es nueva.' },
        { t: 'table', head: ['Persona', 'sprechen', 'Lectura'], rows: [
          ['ich', 'spreche', 'shpréje'],
          ['du', 'sprichst', 'shprijst'],
          ['er / sie', 'spricht', 'shprijt'],
          ['wir / Sie', 'sprechen', 'shpréjen']
        ]},
        { t: 'rule', h: 'La negación del idioma', p: 'Para decir que no hablás algo: <b>Ich spreche kein Englisch</b>. «kein» va delante del idioma y se declina como ein. Si querés suavizar: <b>Ich spreche nicht so gut Englisch</b>.' },
        { t: 'table', head: ['Cuánto', 'Alemán', 'Lectura'], rows: [
          ['un poco', 'ein bisschen', 'ain bísjen'],
          ['bien', 'gut', 'guut'],
          ['muy bien', 'sehr gut', 'zer guut'],
          ['mal', 'schlecht', 'shlejt']
        ]},
        { t: 'p', p: 'El verbo <b>lernen</b> (aprender) es regular y aparece siempre que hablás de tu proceso: <b>Ich lerne Deutsch</b>. No hace falta «estudiar»: en la vida diaria, lernen alcanza.' }
      ],
      exercises: [
        { id: 'd5g1', skill: 'schreiben', kind: 'fill', q: 'Completá el verbo.', sentence: 'Du ___ gut Deutsch.', answers: ['sprichst'], hint: 'sprechen', why: 'du sprichst: la e se convierte en i.' },
        { id: 'd5g2', skill: 'lesen', kind: 'choice', q: '¿Cuál significa «No hablo inglés»?', options: ['Ich spreche nicht Englisch gut.', 'Ich spreche kein Englisch.', 'Ich spreche nein Englisch.'], answer: 1, why: 'Idioma negado con kein: kein Englisch.' },
        { id: 'd5g3', skill: 'schreiben', kind: 'fill', q: 'Completá «un poco».', sentence: 'Ich spreche ___ Deutsch.', answers: ['ein bisschen', 'ein bißchen', 'bisschen'], hint: 'ein bisschen', why: 'ein bisschen = un poco.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras de idiomas', minutes: 6,
      items: [
        { de: 'die Sprache', read: 'di shpráje', es: 'el idioma', ex_de: 'Deutsch ist eine schöne Sprache.', ex_es: 'El alemán es un idioma lindo.' },
        { de: 'sprechen', read: 'shpréjen', es: 'hablar', ex_de: 'Ich spreche Spanisch.', ex_es: 'Hablo español.' },
        { de: 'Deutsch', read: 'dóitsh', es: 'alemán', ex_de: 'Ich lerne Deutsch.', ex_es: 'Aprendo alemán.' },
        { de: 'Spanisch', read: 'shpánish', es: 'español', ex_de: 'Meine Muttersprache ist Spanisch.', ex_es: 'Mi lengua materna es el español.' },
        { de: 'Englisch', read: 'énglish', es: 'inglés', ex_de: 'Ich spreche ein bisschen Englisch.', ex_es: 'Hablo un poco de inglés.' },
        { de: 'lernen', read: 'lérnen', es: 'aprender', ex_de: 'Ich lerne jeden Tag.', ex_es: 'Aprendo todos los días.' },
        { de: 'verstehen', read: 'fershtéen', es: 'entender', ex_de: 'Ich verstehe nicht alles.', ex_es: 'No entiendo todo.' },
        { de: 'ein bisschen', read: 'ain bísjen', es: 'un poco', ex_de: 'Ein bisschen Deutsch.', ex_es: 'Un poco de alemán.' },
        { de: 'sehr gut', read: 'zer guut', es: 'muy bien', ex_de: 'Ich spreche sehr gut Spanisch.', ex_es: 'Hablo muy bien español.' },
        { de: 'die Muttersprache', read: 'di mútershpráje', es: 'la lengua materna', ex_de: 'Meine Muttersprache ist Spanisch.', ex_es: 'Mi lengua materna es el español.' }
      ],
      exercises: [
        { id: 'd5v1', skill: 'lesen', kind: 'choice', q: '¿Qué significa Muttersprache?', options: ['Idioma extranjero', 'Lengua materna', 'Idioma del trabajo'], answer: 1, why: 'Mutter = madre, Sprache = idioma.' },
        { id: 'd5v2', skill: 'schreiben', kind: 'fill', q: 'Escribí «aprender».', sentence: 'Ich ___ Deutsch.', answers: ['lerne'], hint: 'lernen', why: 'ich lerne.' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: sp, eu y la ch de sprechen', minutes: 4,
      blocks: [
        { t: 'p', p: 'La combinación sp al inicio suena «shp», no «sp». Y la ch después de e es suave. Con estas dos reglas, sprechen deja de ser un trabalenguas.' }
      ],
      items: [
        { de: 'sprechen', read: 'shpréjen', tip: 'sp = shp. ch suave, como j liviana.' },
        { de: 'Deutsch', read: 'dóitsh', tip: 'eu = oi. Cierra con sh: «dóitsh».' },
        { de: 'Sprache', read: 'shpráje', tip: 'shp + r + a larga + je. Cuatro golpes de voz.' },
        { de: 'verstehen', read: 'fershtéen', tip: 'v = f, st = sht. «fer-shtéen».' }
      ]
    },
    {
      type: 'listen', title: 'Hören: cuatro personas y sus idiomas', minutes: 4,
      script: [
        { who: 'Ana', de: 'Ich spreche Deutsch, Englisch und ein bisschen Spanisch.', es: 'Hablo alemán, inglés y un poco de español.' },
        { who: 'Bruno', de: 'Ich spreche Deutsch und Italienisch. Englisch spreche ich nicht so gut.', es: 'Hablo alemán e italiano. Inglés no hablo tan bien.' },
        { who: 'Marta', de: 'Meine Muttersprache ist Spanisch. Ich lerne Deutsch.', es: 'Mi lengua materna es el español. Aprendo alemán.' },
        { who: 'Youcef', de: 'Ich spreche Arabisch, Französisch und Englisch.', es: 'Hablo árabe, francés e inglés.' }
      ],
      exercises: [
        { id: 'd5h1', skill: 'hoeren', kind: 'choice', q: '¿Quién habla italiano?', options: ['Ana', 'Bruno', 'Marta'], answer: 1, why: 'Bruno: «Ich spreche … Italienisch».' },
        { id: 'd5h2', skill: 'hoeren', kind: 'choice', q: '¿Qué idioma NO habla bien Bruno?', options: ['Alemán', 'Italiano', 'Inglés'], answer: 2, why: '«Englisch spreche ich nicht so gut».' },
        { id: 'd5h3', skill: 'hoeren', kind: 'choice', q: '¿Quién habla tres idiomas completos?', options: ['Ana', 'Youcef', 'Marta'], answer: 1, why: 'Árabe, francés e inglés: tres.' }
      ]
    },
    {
      type: 'read', title: 'Lesen: el aviso de la escuela', minutes: 3,
      blocks: [
        { t: 'p', h: 'Sprachschule Mitte', p: 'Cursos de alemán: A1 lunes y miércoles 18:00, A2 martes y jueves 19:00. Inscripción en la oficina, con documento. El curso incluye audio y material digital. Idiomas de consulta: alemán, inglés, español.' }
      ],
      exercises: [
        { id: 'd5r1', skill: 'lesen', kind: 'choice', q: '¿Qué días es el curso A1?', options: ['Martes y jueves', 'Lunes y miércoles', 'Sábados'], answer: 1, why: 'A1: Montag und Mittwoch.' },
        { id: 'd5r2', skill: 'lesen', kind: 'choice', q: '¿En qué idiomas se puede consultar?', options: ['Solo alemán', 'Alemán, inglés y español', 'Solo inglés'], answer: 1, why: 'El aviso lo dice al final.' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tus idiomas', minutes: 6,
      task: 'Escribí cuatro frases sobre tus idiomas: cuál es tu lengua materna, qué hablás, cuánto alemán hablás y qué querés aprender.',
      fields: [
        { id: 'd5w1', skill: 'schreiben', label: 'Tu lengua materna', placeholder: 'Meine Muttersprache ist …', tokens: ['meine', 'muttersprache', 'ist'], model: 'Meine Muttersprache ist Spanisch.' },
        { id: 'd5w2', skill: 'schreiben', label: 'Qué idiomas hablás', placeholder: 'Ich spreche …', tokens: ['ich', 'spreche'], model: 'Ich spreche Spanisch und Englisch.' },
        { id: 'd5w3', skill: 'schreiben', label: 'Cuánto alemán', placeholder: 'Ich spreche … Deutsch.', tokens: ['deutsch'], model: 'Ich spreche ein bisschen Deutsch.' },
        { id: 'd5w4', skill: 'schreiben', label: 'Qué querés aprender', placeholder: 'Ich lerne …', tokens: ['ich', 'lerne'], model: 'Ich lerne jeden Tag Deutsch.' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana', minutes: 5,
      intro: 'Ana quiere saber cómo te manejás con los idiomas. Contestá con frases cortas.',
      turns: [
        { ana: 'Welche Sprachen sprichst du?', es: '¿Qué idiomas hablás?', accept: [['ich spreche'], ['spanisch'], ['englisch']], model: 'Ich spreche Spanisch und Englisch.' },
        { ana: 'Und wie gut sprichst du Deutsch?', es: '¿Y qué tan bien hablás alemán?', accept: [['ein bisschen'], ['gut'], ['sehr gut'], ['schlecht'], ['lerne']], model: 'Ich spreche ein bisschen Deutsch. Ich lerne jeden Tag.' },
        { ana: 'Verstehst du alles im Kurs?', es: '¿Entendés todo en el curso?', accept: [['nicht alles'], ['ja'], ['nein'], ['ein bisschen'], ['ich verstehe']], model: 'Nein, ich verstehe nicht alles. Aber ich lerne.' },
        { ana: 'Sehr gut! Welche Sprache möchtest du noch lernen?', es: '¡Muy bien! ¿Qué otro idioma te gustaría aprender?', accept: [['ich möchte'], ['deutsch'], ['englisch'], ['italienisch'], ['französisch'], ['ich weiß nicht']], model: 'Ich möchte Deutsch lernen.' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 5',
    can: ['Nombrar tus idiomas y tu lengua materna.', 'Decir cuánto hablás cada uno.', 'Usar du sprichst con el cambio de vocal.'],
    note: 'El verbo sprechen es el primer verbo irregular del curso. Va a volver muchas veces: en alemán los verbos frecuentes son los que más cambian.'
  }
},
/* ─────────────────────────── DÍA 6 ─────────────────────────── */
{
  id: 'd6', n: 6, title: 'Meine Familie', es: 'Mi familia', minutes: 33,
  goal: 'Hablar de tu familia y tu situación civil con mein/meine y el verbo haben, y escribir un mensaje corto de 30 palabras.',
  can: ['Presentar a tu familia con mein/meine.', 'Usar haben para decir lo que tenés.', 'Escribir un mensaje corto con saludo, información y despedida.'],
  steps: [
    {
      type: 'situation', title: 'Una foto en el teléfono', minutes: 3,
      blocks: [
        { t: 'p', h: 'Pasillo, 11:00', p: 'Marta muestra una foto. Todos empiezan a hablar de hermanos, hijos, padres. Vos escuchás y después contás lo tuyo. No hace falta contar todo: hace falta poder decir algo.' },
        { t: 'dialog', who: 'Marta', lines: [
          { de: 'Das ist meine Familie. Das ist mein Bruder und das ist meine Schwester.', read: 'das ist máine familíe. das ist main brúder unt das ist máine shvéster.', es: 'Esta es mi familia. Este es mi hermano y esta es mi hermana.' },
          { de: 'Und du? Hast du Geschwister?', read: 'unt du? jast du geshvíster?', es: '¿Y vos? ¿Tenés hermanos?' },
          { who: 'Andreas', de: 'Ich habe eine Schwester. Sie wohnt in Buenos Aires.', read: 'ij jábe áine shvéster. zii vóont in búenos áires.', es: 'Tengo una hermana. Ella vive en Buenos Aires.' }
        ]},
        { t: 'note', h: 'Geschwister', p: 'No hay una palabra española exacta: Geschwister son hermanos y hermanas juntos. Una palabra que ahorra una lista.' }
      ]
    },
    {
      type: 'grammar', title: 'Descubrimiento: mein, meine y el verbo haben', minutes: 8,
      blocks: [
        { t: 'p', p: 'En español «mi» no cambia: mi hermano, mi hermana. En alemán sí cambia según el género del sustantivo: <b>mein</b> Bruder (masculino), <b>meine</b> Schwester (femenino), <b>mein</b> Kind (neutro). La terminación -e aparece con el femenino y con el plural.' },
        { t: 'table', head: ['Español', 'Alemán', 'Por qué'], rows: [
          ['mi hermano', 'mein Bruder', 'masculino: sin -e'],
          ['mi hermana', 'meine Schwester', 'femenino: -e'],
          ['mi hijo', 'mein Sohn', 'masculino'],
          ['mi hija', 'meine Tochter', 'femenino'],
          ['mis padres', 'meine Eltern', 'plural: -e']
        ]},
        { t: 'rule', h: 'haben: tener', p: 'ich habe · du hast · er/sie hat · wir/Sie haben. Con esto ya podés decir «Ich habe einen Bruder» y «Ich habe zwei Kinder».' },
        { t: 'table', head: ['Estado civil', 'Alemán', 'Lectura'], rows: [
          ['casado/a', 'verheiratet', 'feráiratet'],
          ['soltero/a', 'ledig', 'léidij'],
          ['divorciado/a', 'geschieden', 'geshíeden'],
          ['vive solo/a', 'Ich wohne allein', 'ij vóone aláin']
        ]},
        { t: 'warn', h: 'La pregunta que no se hace', p: 'En Alemania preguntar por el estado civil o por hijos a alguien que recién conocés puede sonar invasivo. Se cuenta si la otra persona lo cuenta primero. La gramática está; el momento lo elegís vos.' }
      ],
      exercises: [
        { id: 'd6g1', skill: 'schreiben', kind: 'fill', q: 'Completá con mein o meine.', sentence: 'Das ist ___ Schwester.', answers: ['meine'], hint: 'femenino', why: 'Schwester es femenino: meine.' },
        { id: 'd6g2', skill: 'schreiben', kind: 'fill', q: 'Completá con mein o meine.', sentence: 'Das ist ___ Bruder.', answers: ['mein'], hint: 'masculino', why: 'Bruder es masculino: mein, sin -e.' },
        { id: 'd6g3', skill: 'schreiben', kind: 'fill', q: 'Completá el verbo.', sentence: 'Du ___ eine Schwester.', answers: ['hast'], hint: 'haben', why: 'du hast.' },
        { id: 'd6g4', skill: 'lesen', kind: 'choice', q: '¿Qué significa «Ich bin ledig»?', options: ['Estoy casado', 'Estoy soltero', 'Estoy divorciado'], answer: 1, why: 'ledig = soltero/a.' }
      ]
    },
    {
      type: 'vocab', title: 'Diez palabras de familia', minutes: 6,
      items: [
        { de: 'die Familie', read: 'di familíe', es: 'la familia', ex_de: 'Meine Familie ist klein.', ex_es: 'Mi familia es chica.' },
        { de: 'die Mutter', read: 'di múter', es: 'la madre', ex_de: 'Meine Mutter wohnt in Salta.', ex_es: 'Mi madre vive en Salta.' },
        { de: 'der Vater', read: 'der fáter', es: 'el padre', ex_de: 'Mein Vater ist 85.', ex_es: 'Mi padre tiene 85.' },
        { de: 'der Bruder', read: 'der brúder', es: 'el hermano', ex_de: 'Ich habe einen Bruder.', ex_es: 'Tengo un hermano.' },
        { de: 'die Schwester', read: 'di shvéster', es: 'la hermana', ex_de: 'Meine Schwester lebt in Córdoba.', ex_es: 'Mi hermana vive en Córdoba.' },
        { de: 'das Kind', read: 'das kint', es: 'el hijo, la criatura', ex_de: 'Ich habe keine Kinder.', ex_es: 'No tengo hijos.' },
        { de: 'die Eltern', read: 'di éltern', es: 'los padres', ex_de: 'Meine Eltern wohnen hier.', ex_es: 'Mis padres viven acá.' },
        { de: 'haben', read: 'jáben', es: 'tener', ex_de: 'Ich habe zwei Schwestern.', ex_es: 'Tengo dos hermanas.' },
        { de: 'verheiratet', read: 'feráiratet', es: 'casado/a', ex_de: 'Ich bin nicht verheiratet.', ex_es: 'No estoy casado.' },
        { de: 'allein', read: 'aláin', es: 'solo/a', ex_de: 'Ich wohne allein.', ex_es: 'Vivo solo.' }
      ],
      exercises: [
        { id: 'd6v1', skill: 'lesen', kind: 'choice', q: '¿Qué significa Eltern?', options: ['Los hijos', 'Los padres', 'Los abuelos'], answer: 1, why: 'die Eltern = los padres (los dos).' },
        { id: 'd6v2', skill: 'schreiben', kind: 'fill', q: 'Escribí «hermana».', sentence: 'meine ___', answers: ['schwester'], hint: 'Schwester', why: 'die Schwester.' }
      ]
    },
    {
      type: 'pron', title: 'Pronunciación: v, ie y la -er final', minutes: 4,
      blocks: [
        { t: 'p', p: 'En alemán la v suena como f, y la -er del final se come hasta quedar en una a corta. Mutter no es «muter» con r fuerte: es «múta».' }
      ],
      items: [
        { de: 'der Vater', read: 'der fáter', tip: 'v = f. «fáter», con la -er suave.' },
        { de: 'die Familie', read: 'di familíe', tip: 'El acento va en -mi-. La ie final se separa: «li-e».' },
        { de: 'verheiratet', read: 'feráiratet', tip: 'v = f, ei = ai, h muda al medio. «fer-ái-ra-tet».' },
        { de: 'die Schwester', read: 'di shvéster', tip: 'sch = sh, y la -er final liviana.' }
      ]
    },
    {
      type: 'listen', title: 'Hören: la familia de Marta', minutes: 4,
      script: [
        { who: 'Marta', de: 'Meine Familie ist klein. Ich habe einen Bruder und eine Schwester.', es: 'Mi familia es chica. Tengo un hermano y una hermana.' },
        { who: 'Marta', de: 'Meine Eltern wohnen in Salta. Mein Bruder wohnt in Córdoba.', es: 'Mis padres viven en Salta. Mi hermano vive en Córdoba.' },
        { who: 'Ana', de: 'Und du, Andreas? Hast du Kinder?', es: '¿Y vos, Andreas? ¿Tenés hijos?' },
        { who: 'Andreas', de: 'Nein, ich habe keine Kinder. Ich wohne allein.', es: 'No, no tengo hijos. Vivo solo.' }
      ],
      exercises: [
        { id: 'd6h1', skill: 'hoeren', kind: 'choice', q: '¿Cuántos hermanos tiene Marta?', options: ['Uno', 'Dos', 'Tres'], answer: 1, why: 'Un hermano y una hermana: dos.' },
        { id: 'd6h2', skill: 'hoeren', kind: 'choice', q: '¿Dónde viven los padres de Marta?', options: ['Córdoba', 'Salta', 'Buenos Aires'], answer: 1, why: '«Meine Eltern wohnen in Salta».' },
        { id: 'd6h3', skill: 'hoeren', kind: 'choice', q: '¿Andreas tiene hijos?', options: ['Sí, dos', 'No', 'No dice'], answer: 1, why: '«Ich habe keine Kinder».' }
      ]
    },
    {
      type: 'read', title: 'Lesen: un correo corto', minutes: 4,
      blocks: [
        { t: 'p', h: 'Asunto: Hallo aus Salta', p: 'Hallo Ana, ich heiße Andreas und ich komme aus Argentinien. Ich wohne in Salta und ich bin 62 Jahre alt. Ich habe eine kleine Familie: meine Mutter und eine Schwester. Ich spreche Spanisch und ein bisschen Deutsch. Bis bald! Andreas' },
        { t: 'note', h: 'La estructura de un mensaje A1', p: 'Saludo · quién sos · de dónde venís y dónde vivís · un dato personal · despedida · tu nombre. Con eso ya cumplís el formato de mensaje corto del examen A1.' }
      ],
      exercises: [
        { id: 'd6r1', skill: 'lesen', kind: 'choice', q: '¿Cuántas personas menciona en su familia?', options: ['Una', 'Dos', 'Tres'], answer: 1, why: 'Su madre y una hermana: dos.' },
        { id: 'd6r2', skill: 'lesen', kind: 'choice', q: '¿Qué dato falta en el correo?', options: ['El nombre', 'La dirección', 'Los idiomas'], answer: 1, why: 'No escribe la dirección, y en un mensaje A1 no hace falta.' },
        { id: 'd6r3', skill: 'lesen', kind: 'choice', q: '¿Con qué cierra?', options: ['Bis bald', 'Guten Tag', 'Wie bitte'], answer: 0, why: '«Bis bald!» = hasta pronto.' }
      ]
    },
    {
      type: 'write', title: 'Schreiben: tu mensaje de 30 palabras', minutes: 7,
      task: 'Escribí un mensaje corto a Ana, como el del ejemplo, con tus datos reales o inventados si preferís. Mínimo 30 palabras: se cuentan al escribir.',
      minWords: 30,
      fields: [
        { id: 'd6w1', skill: 'schreiben', label: 'Saludo', placeholder: 'Hallo Ana,', answers: ['hallo ana', 'hallo', 'liebe ana', 'guten tag'], model: 'Hallo Ana,' },
        { id: 'd6w2', skill: 'schreiben', label: 'Quién sos y de dónde venís', placeholder: 'Ich heiße … und ich komme aus …', tokens: ['ich', 'heiße', 'komme', 'aus'], model: 'Ich heiße Andreas und ich komme aus Argentinien.' },
        { id: 'd6w3', skill: 'schreiben', label: 'Dónde vivís y tu familia', placeholder: 'Ich wohne in … und ich habe …', tokens: ['ich', 'wohne', 'familie'], model: 'Ich wohne in Salta und meine Familie ist klein.' },
        { id: 'd6w4', skill: 'schreiben', label: 'Despedida', placeholder: 'Bis …', answers: ['bis bald', 'viele grüße', 'tschüss', 'auf wiedersehen'], model: 'Bis bald!' }
      ]
    },
    {
      type: 'speak', title: 'Conversación con Ana', minutes: 6,
      intro: 'Ana pregunta por tu familia. Podés contestar con datos reales o inventados: la práctica funciona igual.',
      turns: [
        { ana: 'Erzähl mir von deiner Familie.', es: 'Contame sobre tu familia.', accept: [['meine familie'], ['ich habe'], ['mein'], ['meine']], model: 'Meine Familie ist klein. Ich habe eine Schwester.' },
        { ana: 'Wo wohnen deine Eltern?', es: '¿Dónde viven tus padres?', accept: [['meine eltern'], ['in salta'], ['sie wohnen'], ['ich weiß nicht'], ['nicht mehr']], model: 'Meine Eltern wohnen in Salta.' },
        { ana: 'Hast du Kinder?', es: '¿Tenés hijos?', accept: [['ja'], ['nein'], ['keine kinder'], ['ich habe']], model: 'Nein, ich habe keine Kinder.' },
        { ana: 'Wohnst du allein?', es: '¿Vivís solo?', accept: [['ja'], ['nein'], ['allein'], ['mit']], model: 'Ja, ich wohne allein.' }
      ]
    }
  ],
  close: {
    title: 'Cierre del día 6',
    can: ['Presentar a tu familia con mein y meine.', 'Decir lo que tenés con haben.', 'Escribir un mensaje corto completo.', 'Hablar de tu situación sin invadir a otros.'],
    note: 'Mañana no hay contenido nuevo: hay repaso y el cierre del bloque. Vas a ver todo lo de la semana junto, y eso es lo que consolida.'
  }
},
/* ─────────────────────────── DÍA 7 ─────────────────────────── */
{
  id: 'd7', n: 7, title: 'Rückblick', es: 'Repaso y cierre del bloque', minutes: 35,
  goal: 'Juntar todo lo de la semana, revisar lo que todavía baila y medirte por competencia con umbrales internos.',
  can: ['Presentarte completo en 60 segundos.', 'Sostener un diálogo corto con Ana.', 'Saber qué te falta antes de seguir.'],
  steps: [
    {
      type: 'situation', title: 'Una semana entera', minutes: 4,
      blocks: [
        { t: 'p', h: 'Aula, último día del bloque', p: 'Ana escribe una pregunta en el pizarrón: <b>Wer bist du?</b> Y agrega, en español, algo que no es gramática: «Esta semana aprendieron a decir quiénes son. Eso no es poco».' },
        { t: 'p', p: 'Hoy no hay vocabulario nuevo. Hay tres cosas: repaso de lo que quedó flojo, una evaluación interna por competencia y una reflexión que no se corrige.' },
        { t: 'note', h: 'Laboratorio, opcional', p: 'Si tenés cinco minutos y ganas: mirá un objeto de tu casa desde donde estás sentado. Describilo en alemán con lo que sabés: <b>Das ist ein Stuhl. Das ist ein Tisch.</b> Después levantate y miralo desde otro lado. ¿Cambió lo que podías decir? Eso es lo que Weltblick llama mirar dos veces. No se evalúa; se siente.' }
      ]
    },
    {
      type: 'review', title: 'Repaso espaciado', minutes: 8,
      intro: 'Estas son las palabras que más te costaron esta semana. Se piden en alemán, sin mirar. Si una no sale, no pasa nada: vuelve mañana.'
    },
    {
      type: 'exam', title: 'Evaluación de cierre del bloque', minutes: 22,
      intro: 'Cinco partes, una por competencia. Se puede repetir. Los umbrales son internos de Weltblick: no son notas oficiales de Goethe y no certifican nada.',
      sections: [
        {
          skill: 'hoeren', title: 'Hören · comprensión auditiva',
          script: [
            { who: 'Ana', de: 'Guten Tag. Ich heiße Ana Weber. Ich komme aus Deutschland und ich wohne in Berlin.', es: 'Buen día. Me llamo Ana Weber. Vengo de Alemania y vivo en Berlín.' },
            { who: 'Bruno', de: 'Hallo, ich bin Bruno Keller. Ich komme aus Österreich. Ich spreche Deutsch und ein bisschen Italienisch.', es: 'Hola, soy Bruno Keller. Vengo de Austria. Hablo alemán y un poco de italiano.' },
            { who: 'Ana', de: 'Und Sie? Wie heißen Sie und wo wohnen Sie?', es: '¿Y usted? ¿Cómo se llama y dónde vive?' }
          ],
          items: [
            { id: 'e-h1', kind: 'choice', q: '¿De dónde viene Ana?', options: ['Österreich', 'Deutschland', 'Argentinien'], answer: 1, why: '«Ich komme aus Deutschland».' },
            { id: 'e-h2', kind: 'choice', q: '¿Dónde vive Ana?', options: ['Wien', 'Berlin', 'Salta'], answer: 1, why: '«Ich wohne in Berlin».' },
            { id: 'e-h3', kind: 'choice', q: '¿Qué idiomas habla Bruno?', options: ['Alemán e italiano', 'Alemán y español', 'Solo alemán'], answer: 0, why: '«Deutsch und ein bisschen Italienisch».' },
            { id: 'e-h4', kind: 'choice', q: '¿Qué registro usa Ana al final?', options: ['du', 'Sie', 'ninguno'], answer: 1, why: '«Wie heißen Sie … wo wohnen Sie»: formal.' },
            { id: 'e-h5', kind: 'fill', q: 'Completá lo que dice Bruno sobre su italiano.', sentence: 'ein ___ Italienisch', answers: ['bisschen', 'bißchen'], why: 'ein bisschen = un poco.' }
          ]
        },
        {
          skill: 'lesen', title: 'Lesen · comprensión de lectura',
          blocks: [
            { t: 'p', h: 'Anmeldung Sprachschule', p: 'Name: Farfan, Andreas · Vorname: Andreas · Nachname: Farfan · Straße: Mitre-Straße 245 · Postleitzahl/Stadt: 4400 Salta · Land: Argentinien · Beruf: Marketing · Alter: 62 · Sprachen: Spanisch, Englisch, Deutsch (A1) · Kurs: A1.2, Montag 18:00 · Familie: ledig, keine Kinder' }
          ],
          items: [
            { id: 'e-r1', kind: 'choice', q: '¿Cuál es el apellido?', options: ['Andreas', 'Farfan', 'Salta'], answer: 1, why: 'Nachname: Farfan.' },
            { id: 'e-r2', kind: 'choice', q: '¿Qué código postal aparece?', options: ['245', '4400', '62'], answer: 1, why: 'Postleitzahl: 4400.' },
            { id: 'e-r3', kind: 'choice', q: '¿Qué día es el curso?', options: ['Montag', 'Dienstag', 'Mittwoch'], answer: 0, why: 'Montag 18:00.' },
            { id: 'e-r4', kind: 'choice', q: '¿Cuál es el estado civil?', options: ['verheiratet', 'ledig', 'geschieden'], answer: 1, why: 'Familie: ledig.' },
            { id: 'e-r5', kind: 'choice', q: '¿Qué nivel de alemán declara?', options: ['A1', 'A2', 'B1'], answer: 0, why: 'Deutsch (A1).' }
          ]
        },
        {
          skill: 'schreiben', title: 'Schreiben · escritura',
          items: [
            { id: 'e-s1', kind: 'fill', q: 'Completá la frase.', sentence: 'Ich ___ aus Argentinien.', answers: ['komme'], why: 'ich komme aus.' },
            { id: 'e-s2', kind: 'fill', q: 'Completá la frase.', sentence: 'Ich ___ in Salta.', answers: ['wohne'], why: 'ich wohne in.' },
            { id: 'e-s3', kind: 'fill', q: 'Completá con mein o meine.', sentence: 'Das ist ___ Bruder.', answers: ['mein'], why: 'Bruder: masculino, sin -e.' },
            { id: 'e-s4', kind: 'write', q: 'Escribí tu presentación completa en una sola frase de al menos 10 palabras: nombre, origen y residencia.', tokens: ['ich', 'heiße', 'komme', 'aus', 'wohne', 'in'], minWords: 10, model: 'Ich heiße Andreas. Ich komme aus Argentinien und ich wohne in Salta.', why: 'Tres datos unidos con und: nombre, origen, residencia.' }
          ]
        },
        {
          skill: 'aussprache', title: 'Aussprache · pronunciación',
          items: [
            { id: 'e-a1', kind: 'choice', q: '¿Cuál lectura suena bien para «ich heiße»?', options: ['ik jáise', 'ij jáise', 'ich jáise'], answer: 1, why: 'ch después de i es suave: «ij».' },
            { id: 'e-a2', kind: 'choice', q: '¿Cómo se lee «wohnen»?', options: ['vóonen', 'guóunen', 'wóonen'], answer: 0, why: 'w alemana = v.' },
            { id: 'e-a3', kind: 'choice', q: '¿Cómo se lee «die Stadt»?', options: ['di stat', 'di shtat', 'di estát'], answer: 1, why: 'st al inicio = sht.' },
            { id: 'e-a4', kind: 'choice', q: '¿Cómo se lee «Deutsch»?', options: ['dóitsh', 'déutsh', 'dóuch'], answer: 0, why: 'eu = oi, y cierra en sh.' }
          ]
        },
        {
          skill: 'sprechen', title: 'Sprechen · expresión oral',
          turns: [
            { ana: 'Guten Tag! Wie heißen Sie?', es: 'Buen día. ¿Cómo se llama usted?', accept: [['ich heiße'], ['ich bin'], ['mein name ist']], model: 'Ich heiße Andreas Farfan.' },
            { ana: 'Woher kommen Sie?', es: '¿De dónde viene usted?', accept: [['ich komme aus'], ['aus argentinien']], model: 'Ich komme aus Argentinien.' },
            { ana: 'Und wo wohnen Sie?', es: '¿Y dónde vive usted?', accept: [['ich wohne in'], ['in salta']], model: 'Ich wohne in Salta.' },
            { ana: 'Was sind Sie von Beruf?', es: '¿Cuál es su profesión?', accept: [['ich bin'], ['ich arbeite'], ['beruf']], model: 'Ich arbeite im Marketing.' },
            { ana: 'Welche Sprachen sprechen Sie?', es: '¿Qué idiomas habla usted?', accept: [['ich spreche'], ['spanisch'], ['deutsch']], model: 'Ich spreche Spanisch, Englisch und ein bisschen Deutsch.' },
            { ana: 'Sehr gut. Erzählen Sie von Ihrer Familie.', es: 'Muy bien. Cuénteme sobre su familia.', accept: [['meine familie'], ['ich habe'], ['ich wohne allein'], ['keine kinder'], ['mein'], ['meine']], model: 'Meine Familie ist klein. Ich wohne allein.' }
          ]
        }
      ]
    },
    {
      type: 'close', title: 'Reflexión y cierre', minutes: 3,
      blocks: [
        { t: 'p', h: 'La pregunta que no tiene nota', p: 'Ana cierra el bloque con una pregunta escrita en el pizarrón, en español: <i>¿Cuándo una palabra extranjera deja de ser una palabra aprendida y se convierte en una palabra que sentimos?</i>' },
        { t: 'p', p: 'No hay respuesta correcta. Hay una observación que puede servirte: esta semana dijiste tu nombre en alemán varias veces. La primera fue una traducción. La décima, quizás, fue solo tu nombre.' },
        { t: 'note', h: 'Qué viene después', p: 'El bloque 2 del Módulo 1 trabaja entorno, descripción y acciones. Antes de abrirlo, conviene que las cinco competencias estén sobre el umbral interno. Si alguna no llega, Weltblick te deja repetir: no hay castigo, hay otra vuelta.' }
      ]
    }
  ],
  close: {
    title: 'Fin del bloque 1',
    can: ['Presentarte completo, informal y formal.', 'Hablar de origen, residencia, trabajo, idiomas y familia.', 'Escribir un mensaje corto de 30 palabras.', 'Entender un diálogo A1 de presentación.'],
    note: 'Estos umbrales son internos de Weltblick. No son una nota oficial de Goethe ni certifican un nivel: el examen oficial lo toma una institución examinadora.'
  }
}

]};

/* Umbrales internos del cierre de bloque (Prompt Maestro v2.0, §12) */
window.WB.thresholds = { schreiben: 90, aussprache: 80, lesen: 80, hoeren: 80, sprechen: 80 };
window.WB.skillNames = { schreiben: 'Escritura', aussprache: 'Pronunciación', lesen: 'Lectura', hoeren: 'Hören', sprechen: 'Sprechen' };
