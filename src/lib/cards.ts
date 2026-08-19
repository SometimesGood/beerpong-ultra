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
    id: "one-up",
    category: "defense",
    title: "Ekstra kopp",
    englishTitle: "One up!",
    description: "Få en ekstra kopp.",
  },
  {
    id: "rewind",
    category: "chaos",
    title: "Tilbakespoling",
    englishTitle: "Rewind",
    description: "Angre motstanders siste treff.",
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
  },
  {
    id: "trade",
    category: "chaos",
    title: "Bytte",
    englishTitle: "Trade",
    description:
      "Trekk nytt kort og velg om du vil bytte neste kort med motstander uten å se det. De må godta.",
  },
  {
    id: "challenge-leader",
    category: "chaos",
    title: "Utfordre lederen",
    englishTitle: "Challenge the leader",
    description: "1v1-duell mot Leo. Første mann til en kopp nede.",
  },
  {
    id: "formation",
    category: "chaos",
    title: "Formasjon",
    englishTitle: "Formation",
    description: "Endre koppformasjon på egne kopper.",
  },
  {
    id: "wager",
    category: "chaos",
    title: "Veddemål",
    englishTitle: "Wager",
    description: "Vedd på at personen bommer = 1 ekstra kopp ned.",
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
];

export const getCardById = (id: string) =>
  POWER_UP_CARDS.find((card) => card.id === id);

export const getCardsByCategory = (category: CardCategory) =>
  POWER_UP_CARDS.filter((card) => card.category === category);
