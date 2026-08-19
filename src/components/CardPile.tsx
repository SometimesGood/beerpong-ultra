"use client";

import type { KeyboardEvent } from "react";
import { CATEGORY_LABELS, type CardCategory } from "@/lib/cards";
import { CATEGORY_THEME } from "@/lib/categoryTheme";
import { cn } from "@/lib/cn";

type CardPileProps = {
  category: CardCategory;
  count: number;
  isDisabled: boolean;
  onDraw: (category: CardCategory) => void;
};

export const CardPile = ({
  category,
  count,
  isDisabled,
  onDraw,
}: CardPileProps) => {
  const theme = CATEGORY_THEME[category];
  const label = CATEGORY_LABELS[category];
  const isEmpty = count === 0;
  const cannotDraw = isDisabled || isEmpty;

  const handleClick = () => {
    if (cannotDraw) {
      return;
    }

    onDraw(category);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={cannotDraw}
      aria-label={
        isEmpty
          ? `${label} er tom`
          : `Trekk ${label}, ${count} kort igjen`
      }
      className={cn(
        "group relative flex h-full min-h-40 w-full touch-manipulation flex-col items-center justify-center rounded-3xl p-3 text-left transition duration-200 landscape:min-h-0",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200",
        cannotDraw && "cursor-not-allowed",
        !cannotDraw && "hover:scale-[1.02] active:scale-[0.98]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-6 top-5 h-full rounded-2xl bg-black/25",
          count < 2 && "hidden",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-4 top-3 h-full rounded-2xl bg-black/20",
          count < 3 && "hidden",
        )}
      />
      <span
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-b p-4 text-white shadow-2xl",
          theme.pile,
          theme.pattern,
          theme.glow,
          isEmpty && "opacity-40 grayscale",
        )}
      >
        <span className="font-display text-xs uppercase tracking-[0.35em] text-white/80">
          {label}
        </span>
        <span className="flex flex-col items-center gap-1">
          <span className="font-display text-6xl leading-none tracking-wide drop-shadow-md landscape:text-5xl">
            {count}
          </span>
          <span className="text-sm font-medium text-white/85">kort</span>
        </span>
        <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
          {isEmpty ? "Tom" : "Trykk for å trekke"}
        </span>
      </span>
    </button>
  );
};
