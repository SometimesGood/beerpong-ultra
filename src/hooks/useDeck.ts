"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { CardCategory } from "@/lib/cards";
import {
  createFreshGame,
  drawFromPile,
  markRevealedAsUsed,
  returnRevealedToPile,
} from "@/lib/deck";
import {
  getDeckSnapshot,
  getServerDeckSnapshot,
  parseDeckState,
  subscribeToDeckStorage,
  writeDeckState,
} from "@/lib/deckStorage";

const subscribeToIsReady = () => () => {};

export const useDeck = () => {
  const isReady = useSyncExternalStore(
    subscribeToIsReady,
    () => true,
    () => false,
  );
  const snapshot = useSyncExternalStore(
    subscribeToDeckStorage,
    getDeckSnapshot,
    getServerDeckSnapshot,
  );
  const state = parseDeckState(snapshot);

  const handleStartRound = useCallback(() => {
    writeDeckState(createFreshGame());
  }, []);

  const handleDraw = useCallback((category: CardCategory) => {
    writeDeckState(drawFromPile(parseDeckState(getDeckSnapshot()), category));
  }, []);

  const handleUseCard = useCallback(() => {
    writeDeckState(markRevealedAsUsed(parseDeckState(getDeckSnapshot())));
  }, []);

  const handleReturnCard = useCallback(() => {
    writeDeckState(returnRevealedToPile(parseDeckState(getDeckSnapshot())));
  }, []);

  return {
    state,
    isReady,
    handleStartRound,
    handleDraw,
    handleUseCard,
    handleReturnCard,
  };
};
