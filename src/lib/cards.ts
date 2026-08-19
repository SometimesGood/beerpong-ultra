export type CardCategory = "attack" | "defense" | "chaos" | "debuff";

export type PowerUpCard = {
  id: string;
  category: CardCategory;
  title: string;
  englishTitle?: string;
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
    englishTitle: "Cannon",
    description: "Neste treff eliminerer 2 kopper.",
  },
  {
    id: "duo",
    category: "attack",
    title: "Duo",
    description: "Begge på laget kaster samtidig, 1 ball hver.",
  },
  {
    id: "bounce",
    category: "attack",
    title: "Sprett",
    englishTitle: "Bounce",
    description: "Lov med sprett på bordet. Kan ikke blokkeres.",
  },
  {
    id: "one-extra",
    category: "attack",
    title: "Ekstra kast",
    englishTitle: "One extra!",
    description: "Kast en ekstra ball.",
  },
  {
    id: "body-shot",
    category: "attack",
    title: "Kroppstreff",
    englishTitle: "Body shot",
    description: "Treff på kopp = eliminer kopp.",
  },
  {
    id: "penalty",
    category: "attack",
    title: "Straffe",
    englishTitle: "Penalty",
    description:
      "To kopper danner et mål. Du ruller ballen mellom. Skårer du, får du fjerne en kopp.",
  },
  {
    id: "shield",
    category: "defense",
    title: "Skjold",
    description: "Blokker neste mål av motstander.",
  },
  {
    id: "DobbelKopp",
    category: "defense",
    title: "Dobbel kopp",
    description: "Legg en ekstra kopp i en av dine kopper. Denne må treffes to ganger for å fjerne koppen.",
  },
  {
    id: "minusBall",
    category: "defense",
    title: "En ball mindre",
    description: "Motstander må kaste med en ball mindre.",
  },
  {
    id: "BurritoDefense",
    category: "defense",
    title: "Burrito!!!",
    description: "Putt to burrito i en av dine kopper. Motstander må treffe burrito for å fjerne burrito.",
  },
  {
    id: "VAR",
    category: "defense",
    title: "VAR",
    description: "Neste kast hvor motstander treffer må gjennomgåes av VAR. Den blir annulert og motstander må kaste på nytt.",
  },
  {
    id: "one-up",
    category: "defense",
    title: "Ekstra kopp",
    englishTitle: "One up!",
    description: "Få en ekstra kopp.",
  },
  {
    id: "jackpot",
    category: "chaos",
    title: "Jackpot",
    description:
      "Treffer du koppen motstander peker på, vinn en ekstra kopp ned.",
  },
  {
    id: "steal",
    category: "chaos",
    title: "Stjel",
    englishTitle: "Steal",
    description: "Stjel motstanders ball i 1 runde.",
  },{
    id: "Colors",
    category: "chaos",
    title: "Fargekast",
    englishTitle: "Colors",
    description: "Bestem en farge. Treffer du den fjerner du alle kopper av den fargen.",
  },
  {
    id: "backwards-throw",
    category: "debuff",
    title: "Baklengs kast",
    description: "Neste kast må kastes baklengs. Ryggen mot bordet.",
  },

  {
    id: "challenge-leader",
    category: "chaos",
    title: "Utfordre",
    englishTitle: "Challenge the leader",
    description: "1v1-duell mot en bestemt motstander. Første mann til en kopp nede.",
  },
  {
    id: "formation",
    category: "chaos",
    title: "Formasjon",
    englishTitle: "Formation",
    description: "Endre koppformasjon på egne kopper. Kopper må røre hverandre.",
  },
  {
    id: "wager",
    category: "chaos",
    title: "Veddemål",
    englishTitle: "Wager",
    description: "Velg to tall mellom 1 og 6. Be motstander kaste to terninger. Om tallene ikke er de du sa så mister motstander 1 kopp. Treffer personen riktig mister du 1 kopp.",
  },
  {
    id: "color-only",
    category: "debuff",
    title: "Kun farge",
    englishTitle: "Color only",
    description:
      "Motstander må treffe en bestemt farge på kopp neste runde.",
  },
  {
    id: "wrong-hand",
    category: "debuff",
    title: "Bytt hånd",
    description: "Motstander må kaste med feil hånd denne runden.",
  },
  {
    id: "sit",
    category: "debuff",
    title: "Sitt",
    englishTitle: "Sit",
    description: "Motstander må sitte og kaste neste runde.",
  },
  {
    id: "bounce-debuff",
    category: "debuff",
    title: "5-sprett",
    englishTitle: "5-bounce",
    description: "Motstander må kaste ballen med 5 sprett for at den skal score.",
  },
  {
    id: "distanceshooting",
    category: "debuff",
    title: "Langkast",
    englishTitle: "Distance shooting",
    description: "Motstander må kaste ballen fra 2 meter lengre bort og fra siden.",
  },
];

export const getCardById = (id: string) =>
  POWER_UP_CARDS.find((card) => card.id === id);

export const getCardsByCategory = (category: CardCategory) =>
  POWER_UP_CARDS.filter((card) => card.category === category);
