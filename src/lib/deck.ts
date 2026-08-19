import {
  CATEGORIES,
  getCardById,
  getCardsByCategory,
  type CardCategory,
} from "@/lib/cards";

export type DeckState = {
  piles: Record<CardCategory, string[]>;
  drawn: string[];
  revealedCardId: string | null;
  hasStarted: boolean;
};

export const shuffle = <T,>(items: T[]): T[] => {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    const swap = next[swapIndex];

    if (current === undefined || swap === undefined) {
      continue;
    }

    next[index] = swap;
    next[swapIndex] = current;
  }

  return next;
};

export const insertAtRandomIndex = <T,>(items: T[], item: T): T[] => {
  const next = [...items];
  const index = Math.floor(Math.random() * (next.length + 1));
  next.splice(index, 0, item);
  return next;
};

export const createShuffledPiles = (): Record<CardCategory, string[]> => {
  const piles = {} as Record<CardCategory, string[]>;

  for (const category of CATEGORIES) {
    piles[category] = shuffle(
      getCardsByCategory(category).map((card) => card.id),
    );
  }

  return piles;
};

export const createFreshGame = (): DeckState => ({
  piles: createShuffledPiles(),
  drawn: [],
  revealedCardId: null,
  hasStarted: true,
});

export const createIdleState = (): DeckState => ({
  piles: {
    attack: [],
    defense: [],
    chaos: [],
    debuff: [],
  },
  drawn: [],
  revealedCardId: null,
  hasStarted: false,
});

export const drawFromPile = (
  state: DeckState,
  category: CardCategory,
): DeckState => {
  const pile = state.piles[category];

  if (pile.length === 0 || state.revealedCardId) {
    return state;
  }

  const [cardId, ...remaining] = pile;

  if (!cardId) {
    return state;
  }

  return {
    ...state,
    piles: {
      ...state.piles,
      [category]: remaining,
    },
    revealedCardId: cardId,
  };
};

export const markRevealedAsUsed = (state: DeckState): DeckState => {
  if (!state.revealedCardId) {
    return state;
  }

  return {
    ...state,
    drawn: [...state.drawn, state.revealedCardId],
    revealedCardId: null,
  };
};

export const returnRevealedToPile = (state: DeckState): DeckState => {
  if (!state.revealedCardId) {
    return state;
  }

  const card = getCardById(state.revealedCardId);

  if (!card) {
    return {
      ...state,
      revealedCardId: null,
    };
  }

  return {
    ...state,
    piles: {
      ...state.piles,
      [card.category]: insertAtRandomIndex(
        state.piles[card.category],
        card.id,
      ),
    },
    revealedCardId: null,
  };
};

export const isDeckState = (value: unknown): value is DeckState => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as DeckState;

  return (
    typeof candidate.hasStarted === "boolean" &&
    (candidate.revealedCardId === null ||
      typeof candidate.revealedCardId === "string") &&
    Array.isArray(candidate.drawn) &&
    Boolean(candidate.piles) &&
    CATEGORIES.every((category) => Array.isArray(candidate.piles[category]))
  );
};
