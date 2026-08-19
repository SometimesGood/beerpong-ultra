"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { CATEGORY_LABELS, type PowerUpCard } from "@/lib/cards";
import { CATEGORY_THEME } from "@/lib/categoryTheme";
import { cn } from "@/lib/cn";

type CardRevealProps = {
  card: PowerUpCard;
  onUsed: () => void;
  onReturn: () => void;
};

export const CardReveal = ({ card, onUsed, onReturn }: CardRevealProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const theme = CATEGORY_THEME[card.category];
  const label = CATEGORY_LABELS[card.category];

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsFlipped(true);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [card.id]);

  const handleFlipNow = () => {
    setIsFlipped(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleFlipNow();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="revealed-card-title"
    >
      <div className="card-scene mx-auto h-[min(72dvh,34rem)] w-full max-w-md">
        <div
          className={cn("card-flipper", isFlipped && "is-flipped")}
          onClick={handleFlipNow}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={
            isFlipped
              ? `${label}: ${card.title}`
              : `Snur ${label}-kort`
          }
        >
          <div
            className={cn(
              "card-face card-face-back flex flex-col items-center justify-center border-4 border-white p-6",
              theme.pile,
              theme.pattern,
              theme.ink,
            )}
          >
            <p
              className={cn(
                "font-display text-sm uppercase tracking-[0.4em]",
                theme.inkMuted,
              )}
            >
              {label}
            </p>
            <p className="mt-6 font-display text-5xl tracking-wide">?</p>
          </div>
          <div className="card-face card-face-front flex flex-col overflow-hidden bg-[#f6edd8] text-[#1a140c]">
            <div className={cn("h-3 w-full", theme.stripe)} />
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.25em]",
                  theme.badge,
                )}
              >
                {label}
              </span>
              <h2
                id="revealed-card-title"
                className="font-display text-5xl leading-none tracking-wide"
              >
                {card.title}
              </h2>
              {card.englishTitle ? (
                <p className="text-sm uppercase tracking-[0.2em] text-[#7a6a52]">
                  {card.englishTitle}
                </p>
              ) : null}
              <p className="max-w-sm text-lg leading-relaxed text-[#3d3426]">
                {card.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReturn}
          className="touch-manipulation rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
        >
          Tilbake i bunken
        </button>
        <button
          type="button"
          onClick={onUsed}
          className="touch-manipulation rounded-2xl bg-amber-300 px-4 py-4 text-base font-bold text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
        >
          Brukt
        </button>
      </div>
    </div>
  );
};
