import { createIdleState, isDeckState, type DeckState } from "@/lib/deck";

const STORAGE_KEY = "beerpong-ultra-deck-v6";
const idleSnapshot = JSON.stringify(createIdleState());

const listeners = new Set<() => void>();

export const subscribeToDeckStorage = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getDeckSnapshot = () =>
  window.localStorage.getItem(STORAGE_KEY) ?? idleSnapshot;

export const getServerDeckSnapshot = () => idleSnapshot;

export const writeDeckState = (state: DeckState) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  for (const listener of listeners) {
    listener();
  }
};

export const parseDeckState = (snapshot: string): DeckState => {
  try {
    const parsed: unknown = JSON.parse(snapshot);

    if (isDeckState(parsed)) {
      return parsed;
    }
  } catch {
    return createIdleState();
  }

  return createIdleState();
};
