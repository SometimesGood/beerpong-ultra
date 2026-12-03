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
  debuff: "Debuff",
};

export const POWER_UP_CARDS: PowerUpCard[] = [
  {
    id: "cannon",
    category: "attack",
    title: "Kanon",
    description: "Neste treff fjerner to kopper.",
  },
  {
    id: "duo",
    category: "attack",
    title: "Duo",
    description: "To på laget ditt kaster samtidig. Begge ballene teller.",
  },
  {
    id: "bounce",
    category: "attack",
    title: "Sprett",
    description: "Sprett ballen i bordet. Ingen får slå den bort.",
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
      "Neste kast: Det holder å treffe en kopp. Ballen trenger ikke gå oppi.",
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
    description: "Treffer du, fjerner du også én kopp ved siden av.",
  },
  {
    id: "row",
    category: "attack",
    title: "Rekke",
    description:
      "Treffer du, fjerner du hele rekken koppen står i, på tvers av bordet.",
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
    description: "Motstanderen får én ball mindre neste gang de kaster.",
  },
  {
    id: "lid",
    category: "defense",
    title: "Lokket",
    description:
      "Legg et lokk eller en serviett over en av koppene dine. Første treff tar bare lokket.",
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
    id: "goalkeeper",
    category: "defense",
    title: "Målvakt",
    description: "Du får slå bort én ball med hånden.",
  },
  {
    id: "relocate",
    category: "defense",
    title: "Flytt",
    description: "Flytt én av koppene dine. Den må stå inntil en annen kopp.",
  },
  {
    id: "jackpot",
    category: "chaos",
    title: "Jackpot",
    description:
      "Motstanderen peker på en kopp. Treffer du den, fjerner du den og én til.",
  },
  {
    id: "steal",
    category: "chaos",
    title: "Stjel",
    description:
      "Ta én ball fra motstanderen neste gang de kaster. Du kaster den selv.",
  },
  {
    id: "colors",
    category: "chaos",
    title: "Fargekast",
    description:
      "Si en farge og kast. Treffer du den fargen, fjerner du alle koppene i den fargen.",
  },
  {
    id: "challenge-leader",
    category: "chaos",
    title: "Utfordre",
    description:
      "Velg én på det andre laget. Dere kaster annenhver ball til én treffer. Det treffet teller.",
  },
  {
    id: "formation",
    category: "chaos",
    title: "Formasjon",
    description: "Flytt om på koppene dine. Alle må stå inntil en annen kopp.",
  },
  {
    id: "wager",
    category: "chaos",
    title: "Veddemål",
    description:
      "Motstanderen holder 1–5 fingre bak ryggen. Gjett antallet. Riktig: fjern én kopp hos dem. Feil: de fjerner én hos deg.",
  },
  {
    id: "blind-move",
    category: "chaos",
    title: "Blindflytt",
    description:
      "Motstanderen lukker øynene. Flytt én av koppene deres. Så kaster du.",
  },
  {
    id: "puppet",
    category: "chaos",
    title: "Dukkefører",
    description:
      "To på motstanderlaget kaster neste ball sammen. Én holder ballen, én styrer armen.",
  },
  {
    id: "backwards-throw",
    category: "debuff",
    title: "Baklengs",
    description: "Motstanderen kaster neste ball med ryggen mot bordet.",
  },
  {
    id: "color-only",
    category: "debuff",
    title: "Kun farge",
    description:
      "Velg en farge. Neste gang motstanderen kaster, teller bare treff i den fargen.",
  },
  {
    id: "wrong-hand",
    category: "debuff",
    title: "Feil hånd",
    description:
      "Motstanderen kaster med den andre hånden neste gang de kaster.",
  },
  {
    id: "sit",
    category: "debuff",
    title: "Sitt",
    description:
      "Motstanderen må sitte neste gang de kaster. På stol eller gulv.",
  },
  {
    id: "bounce-debuff",
    category: "debuff",
    title: "Fem sprett",
    description:
      "Motstanderens neste ball må sprette fem ganger i bordet for å telle.",
  },
  {
    id: "distance-shooting",
    category: "debuff",
    title: "Langkast",
    description:
      "Motstanderen tar to store steg til siden og kaster derfra neste gang.",
  },
  {
    id: "eyes-closed",
    category: "debuff",
    title: "Lukk øynene",
    description: "Motstanderen kaster neste ball med lukkede øyne.",
  },
  {
    id: "christmas-song",
    category: "debuff",
    title: "Julesang",
    description:
      "Motstanderen må synge en julesang mens de kaster neste gang. Ingen sang, ingen treff.",
  },
  {
    id: "brand-shout",
    category: "debuff",
    title: "Elbilmerke",
    description:
      "Motstanderen må rope et elbilmerke før hvert kast neste gang. Ingen rop, ingen treff.",
  },
];

export const getCardById = (id: string) =>
  POWER_UP_CARDS.find((card) => card.id === id);

export const getCardsByCategory = (category: CardCategory) =>
  POWER_UP_CARDS.filter((card) => card.category === category);
