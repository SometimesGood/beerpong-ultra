export type QuizTopic = "foreningen" | "elbil" | "julebord";

export type QuizQuestion = {
  id: string;
  topic: QuizTopic;
  question: string;
  answer: string;
  hostNote?: string;
};

export const QUIZ_TOPIC_LABELS: Record<QuizTopic, string> = {
  foreningen: "Foreningen",
  elbil: "Elbil",
  julebord: "Julebord",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "founded",
    topic: "foreningen",
    question: "Hvilket år ble Norsk elbilforening stiftet?",
    answer: "1995",
    hostNote: "1. november 1995. Aktiviteten startet i 1992, men det er 1995 som gjelder.",
  },
  {
    id: "website",
    topic: "foreningen",
    question: "Hva er nettadressen til Elbilforeningen?",
    answer: "elbil.no",
  },
  {
    id: "secretary",
    topic: "foreningen",
    question: "Hvem er generalsekretær i Norsk elbilforening?",
    answer: "Christina Bu",
    hostNote: "Hun har hatt jobben siden 2014.",
  },
  {
    id: "office",
    topic: "foreningen",
    question: "I hvilken by ligger kontoret til Elbilforeningen?",
    answer: "Oslo",
    hostNote: "Møllergata 16. Byen er nok.",
  },
  {
    id: "members",
    topic: "foreningen",
    question: "Omtrent hvor mange medlemmer har Elbilforeningen?",
    answer: "Rundt 120 000",
    hostNote: "Godta alt fra 100 000 til 140 000.",
  },
  {
    id: "early-cars",
    topic: "foreningen",
    question: "Nevn én tidlig norsk elbil som Elbilforeningen ofte trekker fram.",
    answer: "Think eller Buddy",
    hostNote: "Ett av navnene holder.",
  },
  {
    id: "time-100",
    topic: "foreningen",
    question: "Christina Bu kom på en Time Magazine-liste i 2024. Hva slags liste?",
    answer: "De 100 mest innflytelsesrike klimalederne",
    hostNote: "Godta «klima» eller «Time 100».",
  },
  {
    id: "for-whom",
    topic: "foreningen",
    question: "Hvem er Elbilforeningen en interesseorganisasjon for?",
    answer: "Elbilister",
    hostNote: "Godta eiere og brukere av elbiler.",
  },
  {
    id: "renewable",
    topic: "foreningen",
    question: "Formålet sier at elbilene skal drives av strøm fra hva slags kilder?",
    answer: "Fornybare",
    hostNote: "Godta vannkraft.",
  },
  {
    id: "local-chapters",
    topic: "foreningen",
    question: "Medlemmene er organisert i lokalforeninger over hele landet. Sant eller usant?",
    answer: "Sant",
  },
  {
    id: "sales-share",
    topic: "elbil",
    question: "Omtrent hvor mange av 100 nye personbiler i Norge i 2025 var elbiler?",
    answer: "96",
    hostNote: "Fasit er 95,9 prosent. Godta 90 til 99.",
  },
  {
    id: "best-model",
    topic: "elbil",
    question: "Hvilken bilmodell ble mest solgt i Norge i 2025?",
    answer: "Tesla Model Y",
  },
  {
    id: "best-brand",
    topic: "elbil",
    question: "Hvilket bilmerke solgte flest nye biler i Norge i 2025?",
    answer: "Tesla",
  },
  {
    id: "passed-diesel",
    topic: "elbil",
    question: "I 2025 ble elbil den største gruppen i bilparken. Hvilken drivlinje røk den forbi?",
    answer: "Diesel",
  },
  {
    id: "finnmark",
    topic: "elbil",
    question: "Hvilket fylke hadde lavest elbilandel på nye biler i 2025?",
    answer: "Finnmark",
    hostNote: "86 prosent. Fortsatt høyt, men lavest i landet.",
  },
  {
    id: "zero-goal",
    topic: "elbil",
    question: "I 2025 sa myndighetene at målet om utslippsfritt nybilsalg i praksis var nådd. Sant eller usant?",
    answer: "Sant",
    hostNote: "Elbilandelen endte på 95,9 prosent.",
  },
  {
    id: "wltp",
    topic: "elbil",
    question: "Hva kalles den offisielle rekkevidden som står i brosjyren?",
    answer: "WLTP",
  },
  {
    id: "el-prix",
    topic: "elbil",
    question: "Hvem står bak rekkeviddetesten El Prix?",
    answer: "NAF og Motor",
    hostNote: "Ikke Elbilforeningen.",
  },
  {
    id: "kwh",
    topic: "elbil",
    question: "Hva står kWh for?",
    answer: "Kilowattime",
  },
  {
    id: "kw-kwh",
    topic: "elbil",
    question: "Hva er forskjellen på kW og kWh?",
    answer: "kW er effekt. kWh er energi.",
    hostNote: "Godta «hvor sterk» mot «hvor mye strøm».",
  },
  {
    id: "type-2",
    topic: "elbil",
    question: "Hvilken kontakt brukes til vanlig lading på de fleste elbiler i Europa?",
    answer: "Type 2",
  },
  {
    id: "ccs",
    topic: "elbil",
    question: "Hva heter den vanlige hurtigladekontakten i Europa?",
    answer: "CCS",
  },
  {
    id: "range-anxiety",
    topic: "elbil",
    question: "Hva kaller vi frykten for å gå tom for strøm?",
    answer: "Rekkeviddeangst",
  },
  {
    id: "winter-range",
    topic: "elbil",
    question: "Hva skjer med rekkevidden når det er kaldt?",
    answer: "Den blir kortere",
  },
  {
    id: "regen",
    topic: "elbil",
    question: "Hva heter det når bilen lager strøm igjen mens du bremser?",
    answer: "Regenerering",
    hostNote: "Godta regenerativ bremsing.",
  },
  {
    id: "charge-at-home",
    topic: "elbil",
    question: "Hvor lader de fleste elbilen sin oftest?",
    answer: "Hjemme",
  },
  {
    id: "hydro",
    topic: "elbil",
    question: "Nesten all strømmen i Norge kommer fra hvilken energikilde?",
    answer: "Vannkraft",
  },
  {
    id: "plain-hybrid",
    topic: "elbil",
    question: "Kan du lade en vanlig hybrid i stikkontakten?",
    answer: "Nei",
    hostNote: "Bare ladbare hybrider kan det.",
  },
  {
    id: "plugin",
    topic: "elbil",
    question: "Hva kaller vi en bil med elmotor og bensinmotor, som også kan lades?",
    answer: "Ladbar hybrid",
  },
  {
    id: "supercharger",
    topic: "elbil",
    question: "Hva heter Teslas eget ladenettverk?",
    answer: "Supercharger",
  },
  {
    id: "lithium",
    topic: "elbil",
    question: "Hvilket grunnstoff gir navn til den vanligste batteritypen i elbiler?",
    answer: "Litium",
  },
  {
    id: "preheat",
    topic: "elbil",
    question: "Hva bør du gjøre med batteriet før hurtiglading på vinteren?",
    answer: "Forvarme det",
    hostNote: "Godta å legge ladestoppet inn i navigasjonen.",
  },
  {
    id: "air-drag",
    topic: "elbil",
    question: "Hvorfor bruker elbilen mer strøm i 110 km/t enn i 80?",
    answer: "Luftmotstanden øker",
    hostNote: "Godta fart eller motstand.",
  },
  {
    id: "vat",
    topic: "elbil",
    question: "Elbiler var lenge fritatt for en kjent avgift ved kjøp. Hvilken?",
    answer: "Moms",
    hostNote: "Engangsavgift teller også som riktig.",
  },
  {
    id: "bus-lane",
    topic: "elbil",
    question: "Elbiler fikk lenge kjøre et sted andre biler ikke fikk. Hvor?",
    answer: "I kollektivfeltet",
  },
  {
    id: "santa-hat",
    topic: "julebord",
    question: "Hvilken farge har den klassiske nisselua?",
    answer: "Rød",
  },
  {
    id: "advent",
    topic: "julebord",
    question: "Hvor mange lys er det i en adventsstake?",
    answer: "4",
  },
  {
    id: "porridge",
    topic: "julebord",
    question: "Hva heter grøten mange setter ut til nissen?",
    answer: "Risengrynsgrøt",
    hostNote: "Godta julegrøt.",
  },
  {
    id: "almond",
    topic: "julebord",
    question: "Hva får du ofte hvis du finner mandelen i grøten?",
    answer: "En marsipangris",
    hostNote: "Godta en gave.",
  },
  {
    id: "pinnekjott",
    topic: "julebord",
    question: "Pinnekjøtt er julemat særlig fra hvilken landsdel?",
    answer: "Vestlandet",
  },
  {
    id: "ribbe",
    topic: "julebord",
    question: "Ribbe er julemat særlig fra hvilken landsdel?",
    answer: "Østlandet",
  },
  {
    id: "lutefisk",
    topic: "julebord",
    question: "Lutefisk lages oftest av hvilken fisk?",
    answer: "Torsk",
  },
  {
    id: "glogg",
    topic: "julebord",
    question: "Hva heter den varme drikken med rødvin og krydder?",
    answer: "Gløgg",
  },
  {
    id: "rudolf",
    topic: "julebord",
    question: "Hva heter reinsdyret med rød nese?",
    answer: "Rudolf",
  },
  {
    id: "second-day",
    topic: "julebord",
    question: "Hva heter dagen etter 1. juledag?",
    answer: "2. juledag",
  },
  {
    id: "ten-cups",
    topic: "julebord",
    question: "Hvor mange kopper har hvert lag i klassisk beer pong?",
    answer: "10",
  },
  {
    id: "bounce-word",
    topic: "julebord",
    question: "Hva kaller vi et kast som spretter i bordet før det treffer?",
    answer: "Sprett",
  },
  {
    id: "cheers",
    topic: "julebord",
    question: "Hva sier du når dere skåler?",
    answer: "Skål",
  },
];

export const QUIZ_IDS = QUIZ_QUESTIONS.map((question) => question.id);

export const getQuizById = (id: string | undefined) =>
  QUIZ_QUESTIONS.find((question) => question.id === id);
