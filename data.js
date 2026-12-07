// ============================================================
//  CONTENUTI DEL SITO — modifica qui testi, link e immagini.
//
//  Ogni testo ha due versioni: T("italiano", "english").
//  Le immagini stanno in /immagini-web: elencale con img("nome-file.jpg", ...)
//  nell'ordine in cui devono comparire. I file .mp4 diventano video.
//
//  SEGNAPOSTO: tutto ciò che è marcato con PH(...) è un testo provvisorio
//  da sostituire (nel sito compare grigio e tratteggiato).
// ============================================================

// Testo bilingue
const T = (it, en) => ({ it, en });

// Percorsi dei file nella cartella /immagini-web
const img = (...files) => files.map(f => "immagini-web/" + encodeURI(f));

// Segna un testo come segnaposto
const PH = (text) => `<span class="ph">${text}</span>`;

// <img> oppure <video> (per .mp4) a seconda del file
const media = (src, attrs = "") => /\.mp4$/i.test(src)
  ? `<video src="${src}" autoplay muted loop playsinline ${attrs}></video>`
  : `<img src="${src}" alt="" ${attrs}>`;

// La tua foto: mettila nella cartella "immagini-web" con questo nome
const PHOTO = "immagini-web/foto-sofia.jpg";

const SITE = {
  name: "Sofia d’Ettorre",
  status: T("Italia", "Italy"),
  email: "sofiadettorre@gmail.com",
  linkedin: { label: "Sofia d’Ettorre", url: "https://www.linkedin.com/in/sofia-d%E2%80%99ettorre-a621b72b3/" },
  // CV: metti il PDF nella cartella "immagini-web" chiamandolo "cv.pdf"
  cv: { label: T("Guarda il CV", "View CV"), url: "immagini-web/cv.pdf" },
  hero: {
    greet: T("Ciao :)", "Hi :)"),
    text: T(
      "Sono Communication Designer e mi occupo di Editoria, Brand Identity e UX/UI Design mantenendo un approccio orientato alla sostenibilità.",
      "I’m a Communication Designer working across Editorial, Brand Identity and UX/UI Design, always with a sustainability-driven approach."
    ),
    cta: T("Buona esplorazione! ★", "Enjoy exploring! ★"),
  },
  bio: T(
    [
      "Designer della comunicazione attualmente a Milano, interessata a esplorare come il design possa dare forma alle idee e trasformarle in esperienze visive significative. Il mio approccio combina <strong>ricerca e sperimentazione</strong>, con una particolare attenzione alla narrazione visiva e alle possibilità offerte dalle nuove tecnologie.",
      "Mi piace muovermi tra discipline diverse, affrontando ogni progetto come un’opportunità per trovare nuovi modi per comunicare.",
    ],
    [
      "Communication designer currently based in Milan, interested in exploring how design can give shape to ideas and turn them into meaningful visual experiences. My approach combines <strong>research and experimentation</strong>, with a particular focus on visual storytelling and the possibilities offered by new technologies.",
      "I enjoy moving between different disciplines, approaching every project as an opportunity to find new ways to communicate.",
    ]
  ),
  work: [
    {
      role: T(
        "Politecnico di Milano, Assistente alla didattica del corso Cultura dell’Immagine Digitale tenuto dalla professoressa Maria Grazia Mattei",
        "Politecnico di Milano, Teaching Assistant for the Digital Image Culture course taught by Professor Maria Grazia Mattei"
      ),
      year: "2026–2027",
    },
    {
      role: T(
        "International School Europe da Fun and School, Coding Teacher",
        "International School Europe by Fun and School, Coding Teacher"
      ),
      year: "2025–2026",
    },
  ],
  education: [
    {
      role: T(
        "Politecnico di Milano, Laurea Magistrale in Design della Comunicazione",
        "Politecnico di Milano, Master’s Degree in Communication Design"
      ),
      year: T("2025–oggi", "2025–present"),
    },
    {
      role: T(
        "Hunan University (Cina), Exchange Semester. Corsi selezionati: Advanced Studies on Emerging Design Frontiers, Cultural Heritage and Digital Innovation, Design Futures and Speculation e Fashion Branding",
        "Hunan University (China), Exchange Semester. Selected courses: Advanced Studies on Emerging Design Frontiers, Cultural Heritage and Digital Innovation, Design Futures and Speculation and Fashion Branding"
      ),
      year: "2025–2026",
    },
    {
      role: T(
        "Politecnico di Milano, Laurea Triennale in Design della Comunicazione",
        "Politecnico di Milano, Bachelor’s Degree in Communication Design"
      ),
      year: "2022–2025",
    },
  ],
  skills: ["Visual Communication", "Brand Identity & Strategy", "Editorial Design & Typography", "UX/UI Design", "Art Direction & Visual Storytelling", "Exhibition Design", "Generative AI & Speculative Design", "Photography"],
  languages: T(
    ["Italiano — madrelingua", "Inglese — C1"],
    ["Italian — native", "English — C1"]
  ),
};

// Etichette fisse dell'interfaccia
const UI = {
  bio: T("Bio", "Bio"),
  work: T("Esperienze", "Experience"),
  education: T("Formazione", "Education"),
  info: T("Info", "Info"),
  moreAbout: T("More about me", "More about me"),
  skills: T("Competenze", "Skills"),
  languages: T("Lingue", "Languages"),
  problem: T("Il problema", "The problem"),
  process: T("Il processo", "The process"),
  result: T("Il risultato", "The result"),
  year: T("Anno", "Year"),
  field: T("Ambito", "Field"),
  course: T("Corso", "Course"),
  team: T("Team", "Team"),
  prev: T("Prec.", "Prev"),
  next: T("Succ.", "Next"),
  prevAria: T("Progetto precedente", "Previous project"),
  nextAria: T("Progetto successivo", "Next project"),
  close: T("Chiudi progetto", "Close project"),
  top: T("Torna su ↑", "Back to top ↑"),
  projects: T("Progetti selezionati", "Selected work"),
  langSwitch: T("Lingua del sito", "Site language"),
  description: T(
    "Portfolio di Sofia d’Ettorre, Communication Designer: editoria, brand identity e UX/UI design con un approccio orientato alla sostenibilità.",
    "Portfolio of Sofia d’Ettorre, Communication Designer: editorial, brand identity and UX/UI design with a sustainability-driven approach."
  ),
};

// ------------------------------------------------------------
//  PROGETTI — ogni progetto ha:
//   title, chip (etichetta blu nella griglia), oneliner (descrizione breve),
//   year, tags (ambito), course (corso, facoltativo), team,
//   problem / process / result (i tre testi della pagina del progetto)
//   oppure info (un unico testo, se il progetto non ha le tre voci).
//  Nei testi, una riga vuota (\n\n) separa i paragrafi.
//  Le immagini dentro img(...) senza i tre puntini davanti compaiono affiancate.
// ------------------------------------------------------------
const SOLO = T("Progetto individuale", "Individual project");

const PROJECTS = [
  {
    slug: "colvmna",
    cover: "16 / 9",            // proporzioni della copertina (larghezza / altezza)
    title: "COLVMNA",
    chip: "Product Design",
    oneliner: T(
      "Una collezione di collectible design per Bianco Sibillino: cinque colonnine scultoree in travertino ricavate dagli scarti di cava.",
      "A collectible design collection for Bianco Sibillino: five sculptural travertine columns made from quarry offcuts."
    ),
    year: "2026",
    tags: ["Brand Extension", "Branding", "Product Design"],
    course: "Licensing and Brand Extension",
    team: SOLO,
    problem: T(
      "Bianco Sibillino è un pregiato travertino bianco estratto ad Acquasanta Terme (Ascoli Piceno, Marche), dalla Cava di San Pietro. Il brief chiedeva un oggetto di collectible design, pezzo unico o micro-collezione, che rispecchiasse i valori del marchio, tra cui il recupero degli scarti: il travertino ha impiegato millenni a formarsi.",
      "Bianco Sibillino is a fine white travertine quarried in Acquasanta Terme (Ascoli Piceno, Marche), at the Cava di San Pietro. The brief asked for a collectible design object, a one-off piece or a micro-collection, reflecting the brand’s values, including the recovery of offcuts: travertine took millennia to form."
    ),
    process: T(
      "Sono partita da tre icone dell’architettura in travertino, tra cui il colonnato di San Pietro e il Palazzo della Civiltà a Roma, e da due riferimenti contemporanei, Sam Klemick e K’Ab Juun. Le forme reinterpretano in sfere e onde il logo del marchio, senza mai essere una citazione, mentre pori e venature di ogni scarto guidano il progetto.",
      "I started from three icons of travertine architecture, including St. Peter’s Colonnade and the Palazzo della Civiltà in Rome, and from two contemporary references, Sam Klemick and K’Ab Juun. The forms reinterpret the brand’s logo as spheres and waves, without ever becoming a quotation, while the pores and veins of each offcut guide the design."
    ),
    result: T(
      "Cinque colonnine alte 18–24 cm, ognuna unica e accompagnata da un certificato che ne racconta il percorso dalla cava. Selezionato tra i sei migliori del corso, presentato al presidente di Eurobuilding, pubblicato da Brand Extension Hub e in arrivo alla Design Week 2027.",
      "Five columns, 18–24 cm tall, each one unique and accompanied by a certificate that tells its journey from the quarry. Selected among the six best projects of the course, presented to the president of Eurobuilding, published by Brand Extension Hub and coming to Design Week 2027."
    ),
    images: [
      ...img("colvmna-01.mp4", "colvmna-02.jpg"),
      img("colvmna-03.jpg", "colvmna-04.jpg"),
      ...img("colvmna-05.jpg"),
      img("colvmna-06.jpg", "colvmna-07.jpg"),
      ...img("colvmna-08.jpg", "colvmna-09.jpg"),
    ],
  },
  {
    slug: "revera",
    cover: "16 / 9",
    title: "Revera",
    chip: "Brand Identity",
    oneliner: T(
      "Un concept di servizio funebre sostenibile: un’urna biodegradabile che fa crescere un albero nella Foresta dei Ricordi.",
      "A concept for a sustainable funeral service: a biodegradable urn that grows a tree in the Forest of Memories."
    ),
    year: "2024",
    tags: ["Brand Identity", "Communication Design"],
    course: T("Laboratorio di Branding", "Branding Studio"),
    team: T(
      "Con Andrea Torriani, Giulia Ferrari, Sebastião Leite, Jessica Pace, Roberta Tasca",
      "With Andrea Torriani, Giulia Ferrari, Sebastião Leite, Jessica Pace, Roberta Tasca"
    ),
    problem: T(
      "Il brief chiedeva di reimmaginare un servizio tradizionale come quello delle pompe funebri, creandone uno nuovo che rispondesse alle esigenze dei clienti e ne condividesse i valori.",
      "The brief asked us to reimagine a traditional service such as funeral services, creating a new one that would meet customers’ needs and share their values."
    ),
    process: T(
      "Siamo partiti da tre valori: sostenibilità, solennità e innovazione. Il logo li traduce in un albero astratto in cui radici e rami hanno lo stesso peso, racchiuso in un ovale che richiama l’urna. Dopo aver definito insieme l’identità visiva, mi sono occupata di tutti gli artefatti cartacei, dell’app e del wayfinding della Foresta dei Ricordi.",
      "We started from three values: sustainability, solemnity and innovation. The logo translates them into an abstract tree in which roots and branches carry the same weight, enclosed in an oval that recalls the urn. After defining the visual identity together, I took care of all the printed materials, the app and the wayfinding of the Forest of Memories."
    ),
    result: T(
      "Un’urna biodegradabile fa crescere un albero dalle ceneri e trasforma la sepoltura in una Foresta dei Ricordi. Con un’app dedicata le famiglie seguono la crescita del proprio albero e se ne prendono cura nel tempo.",
      "A biodegradable urn grows a tree from the ashes and turns burial into a Forest of Memories. With a dedicated app, families follow the growth of their tree and care for it over time."
    ),
    images: img("revera-01.mp4", "revera-02.jpg", "revera-03.jpg", "revera-04.jpg", "revera-05.jpg", "revera-06.jpg", "revera-07.png", "revera-08.jpg", "revera-09.jpg", "revera-10.jpg", "revera-11.jpg"),
  },
  {
    slug: "glitch-of-us",
    cover: "1182 / 921",
    title: "Glitch of Us",
    chip: "Exhibition",
    oneliner: T(
      "Un percorso espositivo immersivo che usa il glitch per riflettere su errore tecnologico e imperfezione umana.",
      "An immersive exhibition that uses the glitch to reflect on technological error and human imperfection."
    ),
    year: "2025",
    tags: ["Exhibition Design", "Brand Identity"],
    course: T("Cultura dell’immagine digitale", "Digital Image Culture"),
    team: T(
      "Con Paride Aldegani, Marianna Bozza, Morena Canevari, Beatrice Cortinovis, Sofia Crescenzo, Mariastella Sanguineti, Alice Torzoni",
      "With Paride Aldegani, Marianna Bozza, Morena Canevari, Beatrice Cortinovis, Sofia Crescenzo, Mariastella Sanguineti, Alice Torzoni"
    ),
    problem: T(
      "Il corso chiedeva di progettare una mostra di glitch art al MEET Digital Culture Center di Milano: portare in uno spazio fisico un fenomeno nato dentro gli schermi.",
      "The course asked us to design a glitch art exhibition at the MEET Digital Culture Center in Milan: bringing a phenomenon born inside screens into a physical space."
    ),
    process: T(
      "Siamo partiti da un’idea: quando l’immagine si rompe, emerge il supporto che la rende possibile. Il percorso si sviluppa in quattro sale, dal glitch come gesto primordiale all’errore assorbito dai social, fino alla saturazione.",
      "We started from one idea: when the image breaks, the medium that makes it possible comes to the surface. The path unfolds across four rooms, from the glitch as a primordial gesture to the error absorbed by social media, up to saturation."
    ),
    result: T(
      "Una mostra immersiva in cui l’errore smette di essere un’anomalia tecnica e diventa occasione per riflettere sull’identità. La consegna finale ha compreso identità visiva, tutti gli artefatti disposti nella mostra, catalogo e mostra navigabile in VR.",
      "An immersive exhibition in which error stops being a technical anomaly and becomes an opportunity to reflect on identity. The final delivery included the visual identity, all the artefacts in the exhibition, a catalogue and a version of the exhibition navigable in VR."
    ),
    images: img("glitch of us-01.jpg", "glitch of us-02.jpg", "glitch of us-03.jpg", "glitch of us-04.jpg", "glitch of us-05.jpg", "glitch of us-06.jpg", "glitch of us-07.jpg", "glitch of us-08.jpg", "glitch of us-09.jpg", "glitch of us-10.jpg", "glitch of us-11.jpg", "glitch of us-12.jpg", "glitch of us-13.jpg", "glitch of us-14.jpg"),
  },
  {
    slug: "clarify",
    cover: "911 / 699",
    title: "Clarify",
    chip: "UX/UI",
    oneliner: T(
      "Un assistente AI che aiuta le persone autistiche a gestire comunicazione e interazioni sul luogo di lavoro.",
      "An AI assistant that helps autistic people manage communication and interactions in the workplace."
    ),
    year: "2026",
    tags: ["UX/UI Design", "AI Agent", "Inclusive Design"],
    course: "Advanced Studies on Emerging Design Frontiers",
    team: SOLO,
    problem: T(
      "Molti adulti autistici, pur avendo competenze preziose come precisione e affidabilità, faticano a trovare e mantenere un lavoro. Le barriere non sono tecniche ma comunicative: linguaggio indiretto, aspettative non dette, segnali sociali da leggere tra le righe.",
      "Many autistic adults, despite valuable skills such as precision and reliability, struggle to find and keep a job. The barriers are not technical but communicative: indirect language, unspoken expectations, social cues to be read between the lines."
    ),
    process: T(
      "Partendo dalla ricerca su autismo, inclusione e interfacce accessibili, ho adottato un approccio accessibility-first: carico cognitivo ridotto, interazioni prevedibili, personalizzazione. Le difficoltà emerse sono diventate cinque funzioni, dalla traduzione dei messaggi indiretti alla prevenzione del burnout.",
      "Starting from research on autism, inclusion and accessible interfaces, I adopted an accessibility-first approach: reduced cognitive load, predictable interactions, personalisation. The difficulties that emerged became five features, from translating indirect messages to preventing burnout."
    ),
    result: T(
      "Clarify è un AI Work Companion che fa da supporto tra la persona e l’ambiente di lavoro, senza sostituire le relazioni umane. Mostra come l’intelligenza artificiale possa diventare uno strumento di accessibilità, non solo di produttività.",
      "Clarify is an AI Work Companion that acts as a support between the person and the work environment, without replacing human relationships. It shows how artificial intelligence can become a tool for accessibility, not just for productivity."
    ),
    images: img("clarify-01.jpg", "clarify-02.jpg", "clarify-03.jpg", "clarify-04.jpg", "clarify-05.jpg", "clarify-06.jpg", "clarify-7.jpg", "clarify-08.jpg", "clarify-09.jpg", "clarify-10.jpg", "clarify-11.jpg", "clarify-12.jpg", "clarify-13.jpg"),
  },
  {
    slug: "help-furaha",
    cover: "3 / 2",
    title: "Reportage Help Furaha",
    chip: "Reportage",
    oneliner: T(
      "Un reportage fotografico in Kenya con i medici di Help Furaha, accanto ai bambini con paralisi cerebrale e autismo.",
      "A photo reportage in Kenya with the doctors of Help Furaha, alongside children with cerebral palsy and autism."
    ),
    year: "2025",
    tags: ["Photography", "Reportage"],
    team: SOLO,
    // questo progetto non ha le tre voci: un unico testo sotto la copertina
    info: T(
      "Help Furaha è un’associazione di medici italiani che cura bambini con paralisi cerebrale e autismo in Kenya.\n\nNel novembre 2025 ho seguito la missione come fotoreporter, prima nella contea di Meru e poi nel deserto di Laisamis.",
      "Help Furaha is an association of Italian doctors who treat children with cerebral palsy and autism in Kenya.\n\nIn November 2025 I followed the mission as a photojournalist, first in Meru County and then in the Laisamis Desert."
    ),
    images: img("furaha-01.jpg", "furaha-02.jpg", "furaha-03.jpg", "furaha-04.jpg", "furaha-05.jpg", "furaha-06.jpg", "furaha-07.jpg", "furaha-08.jpg", "furaha-09.jpg", "furaha-10.jpg", "furaha-11.jpg"),
  },
  {
    slug: "dexa",
    cover: "16 / 9",
    title: "DEXA",
    chip: "Speculative",
    oneliner: T(
      "E se il fumo di sigaretta potesse purificare l’aria? Uno scenario speculativo su inquinamento e innovazione.",
      "What if cigarette smoke could purify the air? A speculative scenario on pollution and innovation."
    ),
    year: "2026",
    tags: ["Speculative Design", "Generative AI"],
    course: "Design Futures and Speculation",
    team: SOLO,
    problem: T(
      "Il corso partiva da Speculative Everything di Dunne e Raby: immaginare futuri possibili per riflettere sulle sfide del presente, senza proporre soluzioni immediate. Il punto di partenza è stato il problema del fumo in Cina.",
      "The course started from Dunne and Raby’s Speculative Everything: imagining possible futures to reflect on the challenges of the present, without proposing immediate solutions. The starting point was the problem of smoking in China."
    ),
    process: T(
      "Dall’analisi dei dati è nata una domanda: e se il fumo di sigaretta potesse purificare l’aria, sovvertendo il ruolo del fumatore? Ho sviluppato lo scenario con uno storyboard, costruito una storia e ideato il prodotto finale.",
      "Data analysis raised a question: what if cigarette smoke could purify the air, overturning the role of the smoker? I developed the scenario through a storyboard, built a story and designed the final product."
    ),
    result: T(
      "DEXA è un dispositivo immaginario che trasforma il fumo in uno strumento di depurazione. Un’ipotesi provocatoria che mette in discussione le nostre idee di inquinamento e sostenibilità.",
      "DEXA is an imaginary device that turns smoke into a tool for purification. A provocative hypothesis that challenges our ideas of pollution and sustainability."
    ),
    images: img("dexa 1.jpg", "dexa 2.jpg", "dexa 3.jpg", "dexa 4.jpg", "dexa 5.jpg", "dexa 6.jpg", "dexa 7.jpg", "dexa 8.jpg", "dexa 9.jpg"),
  },
  {
    slug: "agosto-moglie-mia-non-ti-conosco",
    cover: "3 / 2",
    title: "Agosto, moglie mia non ti conosco",
    chip: "Editorial",
    oneliner: T(
      "Un libro visivo che porta a teatro il romanzo di Achille Campanile, rompendo la quarta parete.",
      "A visual book that brings Achille Campanile’s novel to the stage, breaking the fourth wall."
    ),
    year: "2025",
    tags: ["Editorial Design", "Visual Storytelling", "Photography"],
    course: T("Progetto finale, Laurea Triennale", "Final project, Bachelor’s Degree"),
    team: T("Con Riccardo Pezzillo", "With Riccardo Pezzillo"),
    problem: T(
      "Achille Campanile scrisse quest’opera del 1930 per il teatro, ma non riuscì mai a metterla in scena come voleva: fu pubblicata come romanzo. Il progetto realizza la sua volontà, portando il lettore a teatro e sfidando la bidimensionalità del libro.",
      "Achille Campanile wrote this 1930 work for the theatre, but never managed to stage it as he wished: it was published as a novel. The project fulfils his intention, bringing the reader to the theatre and challenging the two-dimensionality of the book."
    ),
    process: T(
      "Abbiamo riscritto il testo in forma di sceneggiatura e costruito un sistema narrativo che intreccia pagine editoriali e sequenze fotografiche. La rottura della quarta parete trasforma la lettura in un’esperienza immersiva e teatrale.",
      "We rewrote the text as a screenplay and built a narrative system that interweaves editorial pages and photographic sequences. Breaking the fourth wall turns reading into an immersive, theatrical experience."
    ),
    result: T(
      "Una nuova edizione del romanzo in forma di libro visivo, accompagnata dalla tesi triennale Beyond the Page: Using the Fourth Wall to Transform a Novel into a Visual Book.",
      "A new edition of the novel as a visual book, accompanied by the bachelor’s thesis Beyond the Page: Using the Fourth Wall to Transform a Novel into a Visual Book."
    ),
    images: img("agosto-01.jpg", "agosto-02.jpg", "agosto-03.jpg", "agosto-04.jpg", "agosto-05.jpg", "agosto-06.jpg", "agosto-07.jpg", "agosto-08.jpg", "agosto-09.jpg"),
  },
  {
    slug: "ancient-sentinels",
    cover: "1701 / 1080",
    title: "Ancient Sentinels",
    chip: "Generative AI",
    oneliner: T(
      "Personaggi originali e un video animato, generati con l’AI, per raccontare il patrimonio culturale.",
      "Original characters and an animated video, generated with AI, to tell the story of cultural heritage."
    ),
    year: "2026",
    tags: ["Generative AI", "Character Design", "3D Rendering", "Storytelling"],
    course: "Cultural Heritage and Digital Innovation",
    team: SOLO,
    problem: T(
      "Nell’anno del cavallo, il corso chiedeva di scegliere un artefatto con un cavallo, dalla preistoria al Medioevo, e trasformarlo in un personaggio capace di raccontarlo in un museo. Il vincolo: usare solo l’intelligenza artificiale generativa.",
      "In the Year of the Horse, the course asked us to choose an artefact featuring a horse, from prehistory to the Middle Ages, and turn it into a character able to tell its story in a museum. The constraint: use only generative artificial intelligence."
    ),
    process: T(
      "Ho scelto i bronzi votivi etruschi con cavallo impennato e arciere scita (VI–V secolo a.C.). I primi risultati erano verosimili ma privi di uno scopo: il progetto è stato quindi ripensato in chiave educativa.",
      "I chose the Etruscan votive bronzes with a rearing horse and a Scythian archer (6th–5th century BC). The first results were realistic but lacked a purpose, so the project was rethought with an educational focus."
    ),
    result: T(
      "Personaggi originali e un video animato, interamente generati con l’AI, che raccontano l’artefatto a un pubblico giovane. Il confronto prima/dopo mostra quanto dati e prompt incidano sulla qualità e sulla coerenza dei risultati.",
      "Original characters and an animated video, entirely generated with AI, that tell the story of the artefact to a young audience. The before/after comparison shows how much data and prompts affect the quality and consistency of the results."
    ),
    images: img("ancient sentinels 1.jpg", "ancient sentinels 2.jpg", "ancient sentinels 3.jpg", "ancient sentinels 4.jpg", "ancient sentinels 5.jpg", "ancient sentinels 6.jpg", "ancient sentinels 7.jpg", "ancient sentinels 8.jpg", "ancient sentinels 9.jpg", "ancient sentinels 10.jpg"),
  },
  {
    slug: "futura",
    cover: "3 / 2",
    title: "FUTURA",
    chip: "Editorial",
    oneliner: T(
      "Una rivista speculativa che usa tipografia e impaginazione come strumenti di critica sociale, a partire da una mostra di Damien Hirst.",
      "A speculative magazine that uses typography and layout as tools of social critique, starting from an exhibition by Damien Hirst."
    ),
    year: "2024",
    tags: ["Editorial Design", "Typography", "Speculative Design"],
    course: "Typographic Design",
    team: T(
      "Con Riccardo Pezzillo, Alessia Gasparini, Lucrezia Polini",
      "With Riccardo Pezzillo, Alessia Gasparini, Lucrezia Polini"
    ),
    problem: T(
      "Il tema del corso era il denaro. Abbiamo scelto come caso studio la mostra Treasures from the Wreck of the Unbelievable di Damien Hirst, per usare tipografia e impaginazione come strumenti di critica sociale.",
      "The theme of the course was money. We chose Damien Hirst’s exhibition Treasures from the Wreck of the Unbelievable as a case study, to use typography and layout as tools of social critique."
    ),
    process: T(
      "La rivista immagina degli scienziati del futuro che scoprono un forziere eroso dal tempo e non riescono a capire il valore delle monete. Una griglia rigida si scontra con monete reali, alterate fisicamente e in post-produzione.",
      "The magazine imagines scientists of the future who discover a chest eroded by time and cannot understand the value of the coins. A rigid grid clashes with real coins, altered both physically and in post-production."
    ),
    result: T(
      "Una rivista sperimentale sulla caducità delle cose materiali e sulla perdita di valore nel tempo, in cui la forma della pagina parla prima ancora del testo.",
      "An experimental magazine on the transience of material things and the loss of value over time, in which the form of the page speaks even before the text."
    ),
    images: img("futura-01.jpg", "futura-02.jpg", "futura-03.jpg", "futura-04.jpg", "futura-05.jpg", "futura-06.jpg"),
  },
];

// ------------------------------------------------------------
//  Illustrazioni pixel della hero: "#" = pixel pieno, "." = vuoto.
//  Puoi ridisegnarle modificando le righe.
// ------------------------------------------------------------
const PIXEL_ART = {
  flower: [
    "..............#..............",
    "............##.##............",
    "...........#.....#...........",
    "..........#.......#..........",
    ".........#.........#.........",
    ".........#.........#.........",
    "........#...........#........",
    "......####.........####......",
    "....##....#.......#....##....",
    "...#.......#.....#.......#...",
    "...#.......#.....#.......#...",
    "..#........#.....#........#..",
    ".#..........#...#..........#.",
    "#...........#...#...........#",
    "#............#.#............#",
    "#...........#...#...........#",
    "#..........###.###..........#",
    ".#........##.###.##........#.",
    "..#......#.#..#..#.#......#..",
    "...#.....#..#####..#.....#...",
    "....##..#....###....#..##....",
    ".....###...#######...###.....",
    "....#.......#####.......#....",
    "...#........#...#........#...",
    "....#......#.....#......#....",
    "....#.....#.......#.....#....",
    ".....#...#.........#...#.....",
    "......###...........###......",
  ],
  sparkle: [
    "......#......",
    ".....#.#.....",
    "....#...#....",
    "....#...#....",
    "..###...###..",
    ".#...#.#...#.",
    "#.....#.....#",
    ".#...#.#...#.",
    "..###...###..",
    "....#...#....",
    "....#...#....",
    ".....#.#.....",
    "......#......",
  ],
  sprig: [
    ".##..##......",
    "###.####.....",
    "###..###.....",
    "...##.#....#.",
    ".#.##......##",
    "###..###...##",
    "####.###.#.#.",
    ".##..##...#..",
    "..........#..",
    "..........#..",
    ".......###.#.",
    "......###..#.",
    "...........#.",
    "............#",
  ],
  apple: [
    "..######....#.......",
    "...######..#........",
    "......###.#.........",
    ".........#..........",
    ".........##.........",
    "...#####..#.#####...",
    "..#.....####.....#..",
    ".#.#####....#####.#.",
    "#.#.....####.....#.#",
    "#.#..............#.#",
    "#.#..............#.#",
    "#.#..............#.#",
    "#.#.....#..#.....#.#",
    "#.#.....#..#.....#.#",
    "#.#.....#..#.....#.#",
    "#.#..............#.#",
    ".#.#............#.#.",
    ".#.#............#.#.",
    "..#.#..........#.#..",
    "..#.#..........#.#..",
    "...#.####..####.#...",
    "...#.....##.....#...",
    "....############....",
  ],
};

// Fiori pixel in fondo alla pagina
PIXEL_ART.footer = [
  "............#.....................................................................................................................................#.............",
  "...........###...........................................######.................................######...........................................###............",
  "...........####........................................####....##.............................##....####........................................####............",
  "..........#####.......................................#....#.....#...........................##....#....#.......................................#####...........",
  "..........#####.....................................##......#.....#.........................##....#......##.....................................#####...........",
  "..........######...................................####....###...###.......................####..###....####...................................######...........",
  "....##....######...#####..........................##..#...#####.#####.....................#####.#####...#..##..........................#####...######....##.....",
  "....####..######.########............#...........##...#...#####.#####.....................#####.#####...#...##...........#............########.######..####.....",
  ".....####.##############..............#..........#...###..#####.#####.....................#####.#####..###...#..........#..............##############.####......",
  ".......##.#####.########..............##........#...#####.#####.#.#.#.....................#####.#####.#####...#........##..............########.#####.##........",
  "...#.##.##.############...............##........#...#####.#.#.#.................................#.#.#.#####...#........##...............############.##.##.#....",
  "..#####..##.##.########................##......#....#####.............................................#####....#......##................########.##.##..#####...",
  ".#####.##......########................##......#...##.#.#.............................................#.#.##...#......##................########......##.#####..",
  ".#####.#######.########................###....#..##.........................................................##..#....###................########.#######.#####..",
  ".######.#######.#######................###....#.#..#.......................................................#..#.#....###................#######.#######.######..",
  "#######..######.#####.#................###....##....#..........................#..........................#....##....###................#.#####.######..#######.",
  "#####....######......#####............####...#.....###........................###........................###.....#...####............#####......######....#####.",
  "#######.#######.####..#####...........#####..#....#####.......................###.......................#####....#..#####...........#####..####.#######.#######.",
  ".######.#######.#####..#####..........#####..#....#####.....................#..#..#.....................#####....#..#####..........#####..#####.#######.######..",
  ".#####.#######.#######...###..........#####..#....#####....................###...###....................#####....#..#####..........###...#######.#######.#####..",
  ".#####.##......#######....##..........#####.##...##.#.##...................###...###...................##.#.##...##.#####..........##....#######......##.#####..",
  "..#####..##.##.########....##.........#####.#..##...........................#..#..#...........................##..#.#####.........##....########.##.##..#####...",
  "...#.##.##.###.########....##..........####.#.#..#............................###............................#..#.#.####..........##....########.###.##.##.#....",
  ".......###.####.#######....###.........####.##....#...........................###...........................#....##.####.........###....#######.####.###........",
  ".....####.#####.#######....###.........####.#....###...........................#...........................###....#.####.........###....#######.#####.####......",
  ".....####.######.#######....##.........####.#...#####.....................................................######..#.####.........##....#######.######.####......",
  ".....#....######...#####....##..........###.#...#####.....................................................######..#.###..........##....#####...######....#......",
  "..........######............##..........#####...#####.....................................................######..#####..........##............######...........",
  "..........######............##...........####...#####.....................................................######..####...........##............######...........",
  "...........####.............###..........####..##.#.##...................................................########.####..........###.............####............",
  "...........####..............##...........###.....................................................................###...........##..............####............",
  "............##...............##...........###.....................................................................###...........##...............##.............",
  ".............#...............##...........###.....................................................................###...........##...............#..............",
  ".............................##............##.....................................................................##............##..............................",
  ".............................##............##.....................................................................##............##..............................",
];
