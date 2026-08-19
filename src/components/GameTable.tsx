"use client";

import { useState } from "react";
import { CardPile } from "@/components/CardPile";
import { CardReveal } from "@/components/CardReveal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DrawnHistory } from "@/components/DrawnHistory";
import { StartScreen } from "@/components/StartScreen";
import { useDeck } from "@/hooks/useDeck";
import { useWakeLock } from "@/hooks/useWakeLock";
import { CATEGORIES, getCardById } from "@/lib/cards";

export const GameTable = () => {
  const {
    state,
    isReady,
    handleStartRound,
    handleDraw,
    handleUseCard,
    handleReturnCard,
  } = useDeck();
  const [isResetOpen, setIsResetOpen] = useState(false);

  useWakeLock(isReady && state.hasStarted);

  const revealedCard = state.revealedCardId
    ? getCardById(state.revealedCardId)
    : undefined;

  const handleOpenReset = () => {
    setIsResetOpen(true);
  };

  const handleCancelReset = () => {
    setIsResetOpen(false);
  };

  const handleConfirmReset = () => {
    setIsResetOpen(false);
    handleStartRound();
  };

  if (!isReady) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-amber-100/70">
        Laster kortstokk…
      </div>
    );
  }

  if (!state.hasStarted) {
    return <StartScreen onStart={handleStartRound} />;
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
      <header className="mb-2 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.35em] text-amber-200/70">
            Kortstokk
          </p>
          <h1 className="font-display text-3xl leading-none tracking-wide text-amber-50">
            Beer Pong Ultra
          </h1>
        </div>
        <button
          type="button"
          onClick={handleOpenReset}
          className="touch-manipulation rounded-xl border border-amber-200/20 px-4 py-3 text-sm font-semibold text-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
        >
          Ny runde
        </button>
      </header>

      <p className="mb-2 text-sm text-amber-100/65">
        Trykk på en bunke for å trekke et tilfeldig kort
      </p>

      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 landscape:grid-cols-4 landscape:grid-rows-1">
        {CATEGORIES.map((category) => (
          <CardPile
            key={category}
            category={category}
            count={state.piles[category].length}
            isDisabled={Boolean(state.revealedCardId)}
            onDraw={handleDraw}
          />
        ))}
      </div>

      <div className="mt-3">
        <DrawnHistory drawnIds={state.drawn} />
      </div>

      {revealedCard ? (
        <CardReveal
          card={revealedCard}
          onUsed={handleUseCard}
          onReturn={handleReturnCard}
        />
      ) : null}

      {isResetOpen ? (
        <ConfirmDialog
          title="Ny runde?"
          description="Alle bunker blandes på nytt, og trukne kort kommer tilbake."
          confirmLabel="Start på nytt"
          cancelLabel="Avbryt"
          onConfirm={handleConfirmReset}
          onCancel={handleCancelReset}
        />
      ) : null}
    </div>
  );
};
