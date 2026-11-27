import {
  CATEGORIES,
  getCardById,
  getCardsByCategory,
  type CardCategory,
} from "@/lib/cards";
import { QUIZ_IDS } from "@/lib/quiz";

export type DeckState = {
  piles: Record<CardCategory, string[]>;
  drawn: string[];
  revealedCardId: string | null;
  hasStarted: boolean;
  quizQueue: string[];
  drawsLeft: number;
  quizCorrect: number;
  quizAsked: number;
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

const refillQuizQueue = (avoidId?: string) => {
  const ids = avoidId ? QUIZ_IDS.filter((id) => id !== avoidId) : QUIZ_IDS;
  const queue = shuffle(ids);

  if (queue.length > 0) {
    return queue;
  }

  return shuffle(QUIZ_IDS);
};

export const createFreshGame = (): DeckState => ({
  piles: createShuffledPiles(),
  drawn: [],
  revealedCardId: null,
  hasStarted: true,
  quizQueue: shuffle(QUIZ_IDS),
  drawsLeft: 0,
  quizCorrect: 0,
  quizAsked: 0,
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
  quizQueue: [],
  drawsLeft: 0,
  quizCorrect: 0,
  quizAsked: 0,
});

export const drawFromPile = (
  state: DeckState,
  category: CardCategory,
): DeckState => {
  const pile = state.piles[category];

  if (pile.length === 0 || state.revealedCardId || state.drawsLeft < 1) {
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
    drawsLeft: 0,
  };
};

export const answerQuiz = (state: DeckState, isCorrect: boolean): DeckState => {
  const [current, ...rest] = state.quizQueue;

  if (!current) {
    return {
      ...state,
      quizQueue: refillQuizQueue(),
    };
  }

  return {
    ...state,
    quizQueue: rest.length > 0 ? rest : refillQuizQueue(current),
    drawsLeft: isCorrect ? 1 : 0,
    quizAsked: state.quizAsked + 1,
    quizCorrect: state.quizCorrect + (isCorrect ? 1 : 0),
  };
};

export const skipQuiz = (state: DeckState): DeckState => {
  const [current, ...rest] = state.quizQueue;

  if (!current) {
    return {
      ...state,
      quizQueue: refillQuizQueue(),
    };
  }

  return {
    ...state,
    quizQueue: [...rest, current],
  };
};

export const declineDraw = (state: DeckState): DeckState => ({
  ...state,
  drawsLeft: 0,
});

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
    CATEGORIES.every((category) => Array.isArray(candidate.piles[category])) &&
    Array.isArray(candidate.quizQueue) &&
    candidate.quizQueue.every((id) => typeof id === "string") &&
    typeof candidate.drawsLeft === "number" &&
    typeof candidate.quizCorrect === "number" &&
    typeof candidate.quizAsked === "number"
  );
};
