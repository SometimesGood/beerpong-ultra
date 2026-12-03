export type QuizTopic =
  | "sport"
  | "kultur"
  | "natur"
  | "historie"
  | "geografi"
  | "flagg"
  | "hverdag"
  | "julebord";

export type QuizQuestion = {
  id: string;
  topic: QuizTopic;
  question: string;
  /** Landskode for et flagg i public/flags, for eksempel "np". */
  flag?: string;
  answer: string;
  hostNote?: string;
};

export const QUIZ_TOPIC_LABELS: Record<QuizTopic, string> = {
  sport: "Sport",
  kultur: "Kultur",
  natur: "Natur og vitenskap",
  historie: "Historie",
  geografi: "Geografi",
  flagg: "Flagg",
  hverdag: "Hverdag",
  julebord: "Julebord",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "ol-gold-count",
    topic: "sport",
    question: "Hvor mange gull tok Norge i vinter-OL 2026?",
    answer: "18",
    hostNote: "41 er tallet på alle medaljene. Gull er 18.",
  },
  {
    id: "klaebo-golds",
    topic: "sport",
    question: "Hvor mange gull tok Johannes Høsflot Klæbo i vinter-OL 2026?",
    answer: "6",
    hostNote: "Seks av seks mulige i langrenn.",
  },
  {
    id: "ski-vm-city",
    topic: "sport",
    question: "I hvilken by var ski-VM i 2025?",
    answer: "Trondheim",
  },
  {
    id: "handball-worlds",
    topic: "sport",
    question: "Håndballjentene vant VM i 2025. Sant eller usant?",
    answer: "Sant",
    hostNote: "De slo Tyskland i finalen.",
  },
  {
    id: "wc-england",
    topic: "sport",
    question: "Hvem slo Norge ut av fotball-VM i 2026?",
    answer: "England",
    hostNote: "Kvartfinale i Miami. 2–1 etter ekstraomganger.",
  },
  {
    id: "oscar-norway",
    topic: "kultur",
    question:
      "Hvilken norsk film vant Oscar for beste internasjonale film i 2026?",
    answer: "Affeksjonsverdi",
    hostNote: "Godta Sentimental Value. Første gang Norge vant den prisen.",
  },
  {
    id: "ibsen",
    topic: "kultur",
    question: "Hvem skrev «Peer Gynt»?",
    answer: "Henrik Ibsen",
    hostNote: "Godta Ibsen.",
  },
  {
    id: "munch",
    topic: "kultur",
    question: "Hvem malte «Skrik»?",
    answer: "Edvard Munch",
    hostNote: "Godta Munch.",
  },
  {
    id: "mona-lisa",
    topic: "kultur",
    question: "Hvem malte Mona Lisa?",
    answer: "Leonardo da Vinci",
    hostNote: "Godta da Vinci.",
  },
  {
    id: "guitar",
    topic: "kultur",
    question: "Hvor mange strenger har en vanlig gitar?",
    answer: "6",
  },
  {
    id: "piano",
    topic: "kultur",
    question: "Hvilket instrument har 88 tangenter?",
    answer: "Piano",
    hostNote: "Godta flygel.",
  },
  {
    id: "spider",
    topic: "natur",
    question: "Hvor mange bein har en edderkopp?",
    answer: "8",
  },
  {
    id: "gold",
    topic: "natur",
    question: "Hva er det kjemiske symbolet for gull?",
    answer: "Au",
  },
  {
    id: "mercury",
    topic: "natur",
    question: "Hvilken planet er nærmest sola?",
    answer: "Merkur",
  },
  {
    id: "jupiter",
    topic: "natur",
    question: "Hvilken planet er størst i solsystemet?",
    answer: "Jupiter",
  },
  {
    id: "blue-whale",
    topic: "natur",
    question: "Hva er det største dyret som lever på jorda?",
    answer: "Blåhval",
  },
  {
    id: "octopus",
    topic: "natur",
    question: "Hvor mange hjerter har en blekksprut?",
    answer: "3",
    hostNote: "Gjelder åttearmet blekksprut.",
  },
  {
    id: "boiling",
    topic: "natur",
    question: "Ved hvor mange grader koker vann ved havnivå?",
    answer: "100 grader",
    hostNote: "Celsius.",
  },
  {
    id: "teeth",
    topic: "natur",
    question: "Hvor mange tenner har et voksent menneske, med visdomstenner?",
    answer: "32",
  },
  {
    id: "skin",
    topic: "natur",
    question: "Hva er kroppens største organ?",
    answer: "Huden",
  },
  {
    id: "photosynthesis",
    topic: "natur",
    question:
      "Hvilken gass tar plantene opp fra lufta når de lager sukker av sollys?",
    answer: "Karbondioksid",
    hostNote: "Godta CO2.",
  },
  {
    id: "constitution",
    topic: "historie",
    question: "Hvilket år fikk Norge grunnloven sin?",
    answer: "1814",
  },
  {
    id: "union-1905",
    topic: "historie",
    question: "Hvilket år ble unionen med Sverige oppløst?",
    answer: "1905",
  },
  {
    id: "moon-year",
    topic: "historie",
    question: "Hvilket år gikk de første menneskene på månen?",
    answer: "1969",
  },
  {
    id: "moon-first",
    topic: "historie",
    question: "Hvem var det første mennesket på månen?",
    answer: "Neil Armstrong",
    hostNote: "Godta Armstrong.",
  },
  {
    id: "berlin-wall",
    topic: "historie",
    question: "Hvilket år falt Berlinmuren?",
    answer: "1989",
  },
  {
    id: "gro",
    topic: "historie",
    question: "Hvem var Norges første kvinnelige statsminister?",
    answer: "Gro Harlem Brundtland",
    hostNote: "Godta Gro.",
  },
  {
    id: "capital-australia",
    topic: "geografi",
    question: "Hva er hovedstaden i Australia?",
    answer: "Canberra",
    hostNote: "Ikke Sydney.",
  },
  {
    id: "capital-canada",
    topic: "geografi",
    question: "Hva er hovedstaden i Canada?",
    answer: "Ottawa",
    hostNote: "Ikke Toronto.",
  },
  {
    id: "capital-turkey",
    topic: "geografi",
    question: "Hva er hovedstaden i Tyrkia?",
    answer: "Ankara",
    hostNote: "Ikke Istanbul.",
  },
  {
    id: "largest-country",
    topic: "geografi",
    question: "Hvilket land er størst i verden i areal?",
    answer: "Russland",
  },
  {
    id: "norway-borders",
    topic: "geografi",
    question: "Hvilke tre land grenser til Norge?",
    answer: "Sverige, Finland og Russland",
    hostNote: "Alle tre må med.",
  },
  {
    id: "highest-mountain",
    topic: "geografi",
    question: "Hva heter Norges høyeste fjell?",
    answer: "Galdhøpiggen",
    hostNote: "2469 meter over havet.",
  },
  {
    id: "longest-river",
    topic: "geografi",
    question: "Hva heter Norges lengste elv?",
    answer: "Glomma",
    hostNote: "Godta Glåma.",
  },
  {
    id: "northernmost",
    topic: "geografi",
    question: "Hvilken by ligger lengst nord: Tromsø, Bodø eller Hammerfest?",
    answer: "Hammerfest",
  },
  {
    id: "boot",
    topic: "geografi",
    question: "Hvilket land har form som en støvel?",
    answer: "Italia",
  },
  {
    id: "machu-picchu",
    topic: "geografi",
    question: "I hvilket land ligger Machu Picchu?",
    answer: "Peru",
  },
  {
    id: "north-sea",
    topic: "geografi",
    question: "Hvilket hav ligger mellom Norge og Storbritannia?",
    answer: "Nordsjøen",
  },
  {
    id: "nordic-population",
    topic: "geografi",
    question: "Hvilket nordisk land har flest innbyggere?",
    answer: "Sverige",
  },
  {
    id: "flag-japan",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "jp",
    answer: "Japan",
  },
  {
    id: "flag-brazil",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "br",
    answer: "Brasil",
    hostNote: "Teksten betyr «Orden og fremskritt».",
  },
  {
    id: "flag-iceland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "is",
    answer: "Island",
    hostNote: "Norge har rødt flagg med blått kors. Island er motsatt.",
  },
  {
    id: "flag-ireland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "ie",
    answer: "Irland",
    hostNote: "Grønt ved stanga. Elfenbenskysten har oransje ved stanga.",
  },
  {
    id: "flag-ivory-coast",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "ci",
    answer: "Elfenbenskysten",
    hostNote: "Godta Côte d'Ivoire. Ikke Irland, som har grønt ved stanga.",
  },
  {
    id: "flag-switzerland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "ch",
    answer: "Sveits",
    hostNote:
      "Ett av bare to kvadratiske nasjonalflagg. Det andre er Vatikanstatens.",
  },
  {
    id: "flag-south-korea",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "kr",
    answer: "Sør-Korea",
    hostNote: "Bare Korea holder ikke. Det må være Sør.",
  },
  {
    id: "flag-portugal",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "pt",
    answer: "Portugal",
  },
  {
    id: "flag-new-zealand",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "nz",
    answer: "New Zealand",
    hostNote: "Fire røde stjerner. Australia har seks hvite.",
  },
  {
    id: "flag-estonia",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "ee",
    answer: "Estland",
    hostNote: "Blått, svart og hvitt.",
  },
  {
    id: "flag-nepal",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "np",
    answer: "Nepal",
    hostNote: "Det eneste nasjonalflagget som ikke er firkantet.",
  },
  {
    id: "flag-cyprus",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    flag: "cy",
    answer: "Kypros",
    hostNote: "Kartet over øya står på flagget.",
  },
  {
    id: "pizza",
    topic: "hverdag",
    question: "Hvilket land kommer pizza fra?",
    answer: "Italia",
  },
  {
    id: "guacamole",
    topic: "hverdag",
    question: "Hva er hovedingrediensen i guacamole?",
    answer: "Avokado",
  },
  {
    id: "minutes",
    topic: "hverdag",
    question: "Hvor mange minutter er det i et døgn?",
    answer: "1440",
  },
  {
    id: "kwh",
    topic: "hverdag",
    question: "Hva står forkortelsen kWh for?",
    answer: "Kilowattime",
  },
  {
    id: "ten-cups",
    topic: "julebord",
    question: "Hvor mange kopper har hvert lag i klassisk beer pong?",
    answer: "10",
  },
  {
    id: "advent",
    topic: "julebord",
    question: "Hvor mange lys er det i en adventsstake?",
    answer: "4",
  },
  {
    id: "rudolf",
    topic: "julebord",
    question: "Hva heter reinsdyret med rød nese?",
    answer: "Rudolf",
    hostNote: "Godta Rudolph.",
  },
];

export const QUIZ_IDS = QUIZ_QUESTIONS.map((question) => question.id);

export const getQuizById = (id: string | undefined) =>
  QUIZ_QUESTIONS.find((question) => question.id === id);
