export type QuizTopic = "sport" | "kultur" | "norge" | "julebord";

export type QuizQuestion = {
  id: string;
  topic: QuizTopic;
  question: string;
  answer: string;
  hostNote?: string;
};

export const QUIZ_TOPIC_LABELS: Record<QuizTopic, string> = {
  sport: "Sport",
  kultur: "Kultur",
  norge: "Norge",
  julebord: "Julebord",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "ol-where",
    topic: "sport",
    question: "Hvor ble vinter-OL 2026 arrangert?",
    answer: "Milano og Cortina",
    hostNote: "Italia. Godta Milano, Cortina eller Italia.",
  },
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
    id: "ol-second",
    topic: "sport",
    question: "Hvem tok nest flest gull i vinter-OL 2026?",
    answer: "USA",
    hostNote:
      "12 gull. Nederland ble nummer tre. Italia hadde like mange gull, men færre sølv.",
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
    id: "wc-winner",
    topic: "sport",
    question: "Hvem vant fotball-VM i 2026?",
    answer: "Spania",
    hostNote: "De slo Argentina 1–0 etter ekstraomganger.",
  },
  {
    id: "wc-runner-up",
    topic: "sport",
    question: "Hvem tapte VM-finalen i 2026?",
    answer: "Argentina",
  },
  {
    id: "wc-hosts",
    topic: "sport",
    question: "Hvilke tre land arrangerte fotball-VM i 2026?",
    answer: "USA, Canada og Mexico",
    hostNote: "Alle tre må med.",
  },
  {
    id: "wc-opening",
    topic: "sport",
    question: "I hvilket land ble åpningskampen i fotball-VM 2026 spilt?",
    answer: "Mexico",
    hostNote: "Estadio Azteca i Mexico by. Landet holder.",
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
    id: "esc-2025",
    topic: "kultur",
    question: "Hvem vant Eurovision i 2025?",
    answer: "Østerrike",
    hostNote: "JJ med «Wasted Love». Godta JJ.",
  },
  {
    id: "esc-norway-2025",
    topic: "kultur",
    question: "Hvem sang for Norge i Eurovision i 2025?",
    answer: "Kyle Alessandro",
    hostNote: "Låta het «Lighter». Norge ble nummer 18.",
  },
  {
    id: "bastu",
    topic: "kultur",
    question: "Hva het Sveriges badstu-låt i Eurovision i 2025?",
    answer: "Bara bada bastu",
    hostNote: "KAJ. De ble nummer 4, og var storfavoritt.",
  },
  {
    id: "esc-2026",
    topic: "kultur",
    question: "Hvem vant Eurovision i 2026?",
    answer: "Bulgaria",
    hostNote: "Dara med «Bangaranga». Første seier til Bulgaria.",
  },
  {
    id: "esc-city-2026",
    topic: "kultur",
    question: "I hvilken by var Eurovision i 2026?",
    answer: "Wien",
    hostNote: "Østerrike vant året før, så finalen ble der.",
  },
  {
    id: "mgp-2026",
    topic: "kultur",
    question: "Hvem vant Melodi Grand Prix i 2026?",
    answer: "Jonas Lovv",
    hostNote: "Låta het «Ya Ya Ya». Han er fra Bergen.",
  },
  {
    id: "rybak",
    topic: "kultur",
    question: "Hvilken plass fikk Alexander Rybak i Melodi Grand Prix i 2026?",
    answer: "2. plass",
    hostNote: "Låta het «Rise».",
  },
  {
    id: "oscar-picture",
    topic: "kultur",
    question: "Hvilken film vant Oscar for beste film i 2026?",
    answer: "One Battle After Another",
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
    id: "oscar-song",
    topic: "kultur",
    question:
      "Hva het Oscar-vinneren for beste sang i 2026, fra KPop Demon Hunters?",
    answer: "Golden",
  },
  {
    id: "oscar-most-noms",
    topic: "kultur",
    question: "Hvilken film fikk flest Oscar-nominasjoner i 2026?",
    answer: "Sinners",
    hostNote: "16 nominasjoner, ny rekord. Den vant fire priser.",
  },
  {
    id: "grammy-album",
    topic: "kultur",
    question: "Hvem vant Grammy for årets album i 2026?",
    answer: "Bad Bunny",
    hostNote:
      "Albumet heter Debí Tirar Más Fotos. Første spanskspråklige vinner.",
  },
  {
    id: "grammy-language",
    topic: "kultur",
    question:
      "Bad Bunny vant Grammy for årets album i 2026. På hvilket språk synger han?",
    answer: "Spansk",
  },
  {
    id: "grammy-song",
    topic: "kultur",
    question: "Hvem vant Grammy for årets låt i 2026?",
    answer: "Billie Eilish",
    hostNote: "Låta het «Wildflower». Godta også broren Finneas.",
  },
  {
    id: "ordinary",
    topic: "kultur",
    question: "Hvilken Alex Warren-låt lå lenge på topp i Norge i 2025?",
    answer: "Ordinary",
  },
  {
    id: "p3-prize",
    topic: "kultur",
    question: "Hvem fikk P3-prisen på NRKs P3 Gull i 2025?",
    answer: "Sigrid",
  },
  {
    id: "astronaut",
    topic: "norge",
    question:
      "Hvem ble i 2025 den første i verdensrommet med bare norsk statsborgerskap?",
    answer: "Jannicke Mikkelsen",
    hostNote: "SpaceX-ferden Fram2, natt til 1. april norsk tid.",
  },
  {
    id: "model-y",
    topic: "norge",
    question: "Hvilken bilmodell ble mest solgt i Norge i 2025?",
    answer: "Tesla Model Y",
  },
  {
    id: "ev-share",
    topic: "norge",
    question:
      "Omtrent hvor mange av 100 nye personbiler i Norge i 2025 var elbiler?",
    answer: "96",
    hostNote: "Fasit er 95,9 prosent. Godta 90 til 99.",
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
