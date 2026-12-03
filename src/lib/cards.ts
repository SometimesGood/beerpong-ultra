export type CardCategory = "attack" | "defense" | "chaos" | "debuff";

export type PowerUpCard = {
  id: string;
  category: CardCategory;
  title: string;
  description: string;
};

export const CATEGORIES: CardCategory[] = [
  "attack",
  "defense",
  "chaos",
  "debuff",
];

export const CATEGORY_LABELS: Record<CardCategory, string> = {
  attack: "Angrep",
  defense: "Forsvar",
  chaos: "Kaos",
  debuff: "Ulempe",
};

export const POWER_UP_CARDS: PowerUpCard[] = [
  {
    id: "cannon",
    category: "attack",
    title: "Kanon",
    description: "Neste treff fjerner to kopper.",
  },
  {
    id: "endless",
    category: "attack",
    title: "Uendelig",
    description: "Kast så mange baller du vil, helt til du treffer.",
  },
  {
    id: "timed",
    category: "attack",
    title: "Tidkast",
    description:
      "Du har 10 sekunder. Kast så mange baller du klarer. Alle treff teller.",
  },
  {
    id: "bounce",
    category: "attack",
    title: "Sprett",
    description:
      "Denne runden får du sprette ballen i bordet. Ingen får slå den bort.",
  },
  {
    id: "one-extra",
    category: "attack",
    title: "Ekstra kast",
    description: "Kast én ball til.",
  },
  {
    id: "body-shot",
    category: "attack",
    title: "Kroppstreff",
    description:
      "Denne runden holder det å treffe en kopp. Ballen trenger ikke gå oppi.",
  },
  {
    id: "penalty",
    category: "attack",
    title: "Straffe",
    description:
      "Bruk to av motstanderens kopper som stolper. Rull ballen mellom dem. Går den gjennom, fjerner du én kopp hos dem.",
  },
  {
    id: "neighbor",
    category: "attack",
    title: "Nabo",
    description: "Denne runden fjerner du også én kopp ved siden av.",
  },
  {
    id: "shield",
    category: "defense",
    title: "Skjold",
    description: "Motstanderens neste treff teller ikke. Koppen blir stående.",
  },
  {
    id: "double-cup",
    category: "defense",
    title: "Dobbel kopp",
    description:
      "Sett en ekstra kopp oppå en av dine. Første treff tar bare den øverste.",
  },
  {
    id: "one-ball-less",
    category: "defense",
    title: "Ett kast mindre",
    description: "Denne runden får motstanderen én ball mindre.",
  },
  {
    id: "var",
    category: "defense",
    title: "VAR",
    description:
      "Motstanderens neste treff teller ikke. De kaster ballen på nytt.",
  },
  {
    id: "one-up",
    category: "defense",
    title: "Ekstra kopp",
    description: "Sett tilbake én kopp du har mistet.",
  },
  {
    id: "relocate",
    category: "defense",
    title: "Flytt",
    description: "Flytt om på alle koppene dine. De må stå inntil hverandre.",
  },
  {
    id: "jackpot",
    category: "chaos",
    title: "Jackpot",
    description:
      "Motstanderen peker på en kopp. Treffer du den, fjerner du den og to til.",
  },
  {
    id: "steal",
    category: "chaos",
    title: "Stjel",
    description:
      "Denne runden tar du én ball fra motstanderen og kaster den selv.",
  },
  {
    id: "wager",
    category: "chaos",
    title: "Veddemål",
    description:
      "Motstanderen holder 1–5 fingre bak ryggen. Gjett antallet. Riktig: fjern tre kopper hos dem. Feil: du mister én kopp.",
  },
  {
    id: "backwards-throw",
    category: "debuff",
    title: "Baklengs",
    description: "Denne runden kaster motstanderen med ryggen mot bordet.",
  },
  {
    id: "wrong-hand",
    category: "debuff",
    title: "Feil hånd",
    description: "Denne runden kaster motstanderen med den andre hånden.",
  },
  {
    id: "sit",
    category: "debuff",
    title: "Sitt",
    description:
      "Denne runden må motstanderen sitte når de kaster. På stol eller gulv.",
  },
  {
    id: "bounce-debuff",
    category: "debuff",
    title: "Fem sprett",
    description:
      "Denne runden må motstanderens baller sprette fem ganger i bordet for å telle.",
  },
  {
    id: "distance-shooting",
    category: "debuff",
    title: "Langkast",
    description:
      "Denne runden tar motstanderen to store steg bakover fra bordet og kaster derfra.",
  },
  {
    id: "eyes-closed",
    category: "debuff",
    title: "Lukk øynene",
    description: "Denne runden kaster motstanderen med lukkede øyne.",
  },
  {
    id: "christmas-song",
    category: "debuff",
    title: "Julesang",
    description:
      "Denne runden må motstanderen synge en julesang mens de kaster. Ingen sang, ingen treff.",
  },
];

export const getCardById = (id: string) =>
  POWER_UP_CARDS.find((card) => card.id === id);

export const getCardsByCategory = (category: CardCategory) =>
  POWER_UP_CARDS.filter((card) => card.category === category);
