"use client";

import { useState } from "react";
import { CardPile } from "@/components/CardPile";
import { CardReveal } from "@/components/CardReveal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DrawnHistory } from "@/components/DrawnHistory";
import { QuizPanel } from "@/components/QuizPanel";
import { StartScreen } from "@/components/StartScreen";
import { useDeck } from "@/hooks/useDeck";
import { useWakeLock } from "@/hooks/useWakeLock";
import { CATEGORIES, getCardById } from "@/lib/cards";
import { getQuizById } from "@/lib/quiz";

export const GameTable = () => {
  const {
    state,
    isReady,
    handleStartRound,
    handleDraw,
    handleUseCard,
    handleReturnCard,
    handleAnswerQuiz,
    handleSkipQuiz,
    handleDeclineDraw,
  } = useDeck();
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  useWakeLock(isReady && state.hasStarted);

  const revealedCard = state.revealedCardId
    ? getCardById(state.revealedCardId)
    : undefined;
  const currentQuiz = getQuizById(state.quizQueue[0]);
  const canDraw = state.drawsLeft > 0;

  const handleOpenReset = () => {
    setIsResetOpen(true);
  };

  const handleCancelReset = () => {
    setIsResetOpen(false);
  };

  const handleConfirmReset = () => {
    setIsResetOpen(false);
    setIsQuizOpen(false);
    handleStartRound();
  };

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleCloseQuiz = () => {
    setIsQuizOpen(false);
  };

  const handleQuizCorrect = () => {
    handleAnswerQuiz(true);
    setIsQuizOpen(false);
  };

  const handleQuizWrong = () => {
    handleAnswerQuiz(false);
    setIsQuizOpen(false);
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
            Norsk elbilforening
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

      {canDraw ? (
        <div className="mb-2 flex items-center justify-between gap-3 rounded-2xl bg-amber-300 px-4 py-3 text-amber-950">
          <p className="font-display text-2xl leading-none tracking-wide">
            Riktig svar. Trekk ett kort
          </p>
          <button
            type="button"
            onClick={handleDeclineDraw}
            className="touch-manipulation shrink-0 rounded-xl px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-950"
          >
            Hopp over
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleOpenQuiz}
          className="mb-2 flex touch-manipulation items-center justify-between gap-3 rounded-2xl bg-amber-300 px-4 py-3 text-left text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
        >
          <span className="font-display text-2xl leading-none tracking-wide">
            Still spørsmål
          </span>
          <span className="text-sm font-semibold">
            {state.quizAsked > 0
              ? `${state.quizCorrect} av ${state.quizAsked}`
              : "Ett kort ved riktig svar"}
          </span>
        </button>
      )}

      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 landscape:grid-cols-4 landscape:grid-rows-1">
        {CATEGORIES.map((category) => (
          <CardPile
            key={category}
            category={category}
            count={state.piles[category].length}
            isLocked={!canDraw}
            isDisabled={Boolean(state.revealedCardId) || !canDraw}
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

      {isQuizOpen && currentQuiz ? (
        <QuizPanel
          question={currentQuiz}
          askedCount={state.quizAsked}
          onCorrect={handleQuizCorrect}
          onWrong={handleQuizWrong}
          onSkip={handleSkipQuiz}
          onClose={handleCloseQuiz}
        />
      ) : null}

      {isResetOpen ? (
        <ConfirmDialog
          title="Ny runde?"
          description="Kortene blandes på nytt, og quizen starter fra null."
          confirmLabel="Start på nytt"
          cancelLabel="Avbryt"
          onConfirm={handleConfirmReset}
          onCancel={handleCancelReset}
        />
      ) : null}
    </div>
  );
};
