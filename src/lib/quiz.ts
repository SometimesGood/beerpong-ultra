export type QuizTopic = "sport" | "kultur" | "geografi" | "flagg" | "julebord";

export type QuizQuestion = {
  id: string;
  topic: QuizTopic;
  question: string;
  emoji?: string;
  answer: string;
  hostNote?: string;
};

export const QUIZ_TOPIC_LABELS: Record<QuizTopic, string> = {
  sport: "Sport",
  kultur: "Kultur",
  geografi: "Geografi",
  flagg: "Flagg",
  julebord: "Julebord",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "ol-gold-country",
    topic: "sport",
    question: "Hvilket land tok flest gull i vinter-OL 2026?",
    answer: "Norge",
    hostNote: "18 gull. 41 medaljer totalt.",
  },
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
    id: "klaebo-record",
    topic: "sport",
    question:
      "Før Klæbo delte tre nordmenn rekorden på åtte OL-gull. Nevn én av dem.",
    answer: "Marit Bjørgen, Bjørn Dæhlie eller Ole Einar Bjørndalen",
    hostNote: "Godta én av de tre. Klæbo har nå 11 OL-gull.",
  },
  {
    id: "ski-vm-city",
    topic: "sport",
    question: "I hvilken by var ski-VM i 2025?",
    answer: "Trondheim",
  },
  {
    id: "ski-jump-scandal",
    topic: "sport",
    question: "Hvilken gren havnet i dresskandale under ski-VM i Trondheim?",
    answer: "Skihopp",
    hostNote: "Godta hopp.",
  },
  {
    id: "handball-worlds",
    topic: "sport",
    question: "Håndballjentene vant VM i 2025. Sant eller usant?",
    answer: "Sant",
    hostNote: "De slo Tyskland i finalen.",
  },
  {
    id: "tour-stage",
    topic: "sport",
    question: "Hvem tok en norsk etappeseier i Tour de France i 2025?",
    answer: "Jonas Abrahamsen",
    hostNote: "Godta Abrahamsen.",
  },
  {
    id: "wc-england",
    topic: "sport",
    question: "Hvem slo Norge ut av fotball-VM i 2026?",
    answer: "England",
    hostNote: "Kvartfinale i Miami. 2–1 etter ekstraomganger.",
  },
  {
    id: "wc-schjelderup",
    topic: "sport",
    question: "Hvem scoret Norges mål mot England i den kvartfinalen?",
    answer: "Andreas Schjelderup",
    hostNote: "Godta Schjelderup.",
  },
  {
    id: "wc-brazil",
    topic: "sport",
    question: "Norge slo Brasil i åttedelsfinalen i VM 2026. Sant eller usant?",
    answer: "Sant",
    hostNote: "2–1.",
  },
  {
    id: "wc-haaland",
    topic: "sport",
    question: "Hvem scoret flest av Norges mål i VM 2026?",
    answer: "Erling Braut Haaland",
    hostNote: "7 av 13 norske mål. Godta Haaland.",
  },
  {
    id: "wc-coach",
    topic: "sport",
    question: "Hvem var landslagssjef for herrelandslaget i fotball i VM 2026?",
    answer: "Ståle Solbakken",
  },
  {
    id: "wc-last-time",
    topic: "sport",
    question: "Når var Norge sist i et fotball-VM før 2026?",
    answer: "1998",
  },
  {
    id: "qualifying-haaland",
    topic: "sport",
    question: "Hvem scoret 16 mål for Norge i VM-kvaliken i 2025?",
    answer: "Erling Braut Haaland",
    hostNote: "Godta Haaland.",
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
    emoji: "🇯🇵",
    answer: "Japan",
  },
  {
    id: "flag-brazil",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇧🇷",
    answer: "Brasil",
    hostNote: "Teksten betyr «Orden og fremskritt».",
  },
  {
    id: "flag-iceland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇮🇸",
    answer: "Island",
    hostNote: "Norge har rødt flagg med blått kors. Island er motsatt.",
  },
  {
    id: "flag-ireland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇮🇪",
    answer: "Irland",
    hostNote: "Grønt ved stanga. Elfenbenskysten har oransje ved stanga.",
  },
  {
    id: "flag-ivory-coast",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇨🇮",
    answer: "Elfenbenskysten",
    hostNote: "Godta Côte d'Ivoire. Ikke Irland, som har grønt ved stanga.",
  },
  {
    id: "flag-switzerland",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇨🇭",
    answer: "Sveits",
    hostNote:
      "Ett av bare to kvadratiske nasjonalflagg. Det andre er Vatikanstatens.",
  },
  {
    id: "flag-south-korea",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇰🇷",
    answer: "Sør-Korea",
    hostNote: "Bare Korea holder ikke. Det må være Sør.",
  },
  {
    id: "flag-portugal",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇵🇹",
    answer: "Portugal",
  },
  {
    id: "flag-new-zealand",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇳🇿",
    answer: "New Zealand",
    hostNote: "Fire røde stjerner. Australia har seks hvite.",
  },
  {
    id: "flag-estonia",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇪🇪",
    answer: "Estland",
    hostNote: "Blått, svart og hvitt.",
  },
  {
    id: "flag-nepal",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇳🇵",
    answer: "Nepal",
    hostNote: "Det eneste nasjonalflagget som ikke er firkantet.",
  },
  {
    id: "flag-cyprus",
    topic: "flagg",
    question: "Hvilket land har dette flagget?",
    emoji: "🇨🇾",
    answer: "Kypros",
    hostNote: "Kartet over øya står på flagget.",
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
