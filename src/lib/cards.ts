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
    description: "Ditt neste treff fjerner to kopper.",
  },
  {
    id: "duo",
    category: "attack",
    title: "Duo",
    description:
      "To fra laget ditt kaster samtidig, én ball hver. Begge kastene teller.",
  },
  {
    id: "bounce",
    category: "attack",
    title: "Sprett",
    description:
      "Du får sprette ballen én gang i bordet. Motstanderen kan ikke slå den bort.",
  },
  {
    id: "one-extra",
    category: "attack",
    title: "Ekstra kast",
    description: "Du får kaste én ball til.",
  },
  {
    id: "body-shot",
    category: "attack",
    title: "Kroppstreff",
    description: "Det holder å treffe koppen. Ballen må ikke gå oppi.",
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
    description:
      "Når du treffer, fjerner du den koppen og én kopp som står inntil.",
  },
  {
    id: "row",
    category: "attack",
    title: "Rekke",
    description:
      "Når du treffer, fjerner du hele rekken den koppen står i. Rekken går på tvers av bordet.",
  },
  {
    id: "shield",
    category: "defense",
    title: "Skjold",
    description:
      "Motstanderens neste treff teller ikke. Koppen blir stående, og ballen er brukt.",
  },
  {
    id: "double-cup",
    category: "defense",
    title: "Dobbel kopp",
    description:
      "Sett en ekstra kopp oppå en av dine. Første treff fjerner bare den øverste. Den under står til neste treff.",
  },
  {
    id: "one-ball-less",
    category: "defense",
    title: "Ett kast mindre",
    description: "Motstanderlaget får ett kast mindre denne runden.",
  },
  {
    id: "lid",
    category: "defense",
    title: "Lokket",
    description:
      "Legg et lokk eller en serviett over én av dine kopper. Første treff tar bare av lokket. Koppen står til neste treff.",
  },
  {
    id: "var",
    category: "defense",
    title: "VAR",
    description:
      "Motstanderens neste ball i en kopp teller ikke. De får kaste den ballen på nytt.",
  },
  {
    id: "one-up",
    category: "defense",
    title: "Ekstra kopp",
    description: "Sett tilbake én kopp du allerede har mistet.",
  },
  {
    id: "goalkeeper",
    category: "defense",
    title: "Målvakt",
    description:
      "Du får bruke hånden én gang og slå bort ballen før den går i koppen.",
  },
  {
    id: "relocate",
    category: "defense",
    title: "Flytt",
    description:
      "Før motstanderen kaster, flytt én av dine kopper. Den må fortsatt stå inntil en annen kopp.",
  },
  {
    id: "jackpot",
    category: "chaos",
    title: "Jackpot",
    description:
      "Be motstanderen peke på én kopp. Treffer du den, fjerner du den og én kopp til.",
  },
  {
    id: "steal",
    category: "chaos",
    title: "Stjel",
    description: "Ta én ball fra motstanderen denne runden, og kast den selv.",
  },
  {
    id: "colors",
    category: "chaos",
    title: "Fargekast",
    description:
      "Si en farge før du kaster. Treffer du en kopp i den fargen, fjerner du alle kopper med samme farge.",
  },
  {
    id: "challenge-leader",
    category: "chaos",
    title: "Utfordre",
    description:
      "Velg én spiller på det andre laget. Dere kaster annenhver ball. Den som treffer først, fjerner koppen.",
  },
  {
    id: "formation",
    category: "chaos",
    title: "Formasjon",
    description:
      "Stokk om på dine egne kopper. De må fortsatt stå samlet, så hver kopp rører en annen.",
  },
  {
    id: "wager",
    category: "chaos",
    title: "Veddemål",
    description:
      "Motstanderen skjuler 1–5 fingre bak ryggen. Du gjetter. Riktig: du fjerner én av deres kopper. Feil: de fjerner én av dine.",
  },
  {
    id: "blind-move",
    category: "chaos",
    title: "Blindflytt",
    description:
      "Motstanderlaget lukker øynene. Du flytter én av koppene deres. Så kaster du.",
  },
  {
    id: "puppet",
    category: "chaos",
    title: "Dukkefører",
    description:
      "To på motstanderlaget kaster neste ball sammen. Den ene holder ballen, den andre styrer armen.",
  },
  {
    id: "backwards-throw",
    category: "debuff",
    title: "Baklengs",
    description: "Motstanderen snur ryggen til bordet og kaster neste ball derfra.",
  },
  {
    id: "color-only",
    category: "debuff",
    title: "Kun farge",
    description:
      "Velg en farge. Denne runden teller bare treff i kopper med den fargen.",
  },
  {
    id: "wrong-hand",
    category: "debuff",
    title: "Feil hånd",
    description: "Motstanderen må kaste med den hånden de ikke pleier å bruke.",
  },
  {
    id: "sit",
    category: "debuff",
    title: "Sitt",
    description:
      "Motstanderen må sitte på en stol eller på gulvet når de kaster denne runden.",
  },
  {
    id: "bounce-debuff",
    category: "debuff",
    title: "Fem sprett",
    description:
      "Kastet teller bare hvis ballen spretter fem ganger i bordet før den treffer.",
  },
  {
    id: "distance-shooting",
    category: "debuff",
    title: "Langkast",
    description:
      "Motstanderen tar to lange steg ut til siden og kaster derfra denne runden.",
  },
  {
    id: "eyes-closed",
    category: "debuff",
    title: "Lukk øynene",
    description: "Motstanderen kaster neste ball med begge øynene lukket.",
  },
  {
    id: "christmas-song",
    category: "debuff",
    title: "Julesang",
    description:
      "Motstanderen må synge minst én linje av en julesang mens ballen er i lufta. Uten sang teller ikke treffet.",
  },
  {
    id: "brand-shout",
    category: "debuff",
    title: "Elbilmerke",
    description:
      "Motstanderen må rope et elbilmerke før ballen slippes. Ellers teller ikke kastet.",
  },
];

export const getCardById = (id: string) =>
  POWER_UP_CARDS.find((card) => card.id === id);

export const getCardsByCategory = (category: CardCategory) =>
  POWER_UP_CARDS.filter((card) => card.category === category);
