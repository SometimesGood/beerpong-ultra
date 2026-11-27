"use client";

import type { KeyboardEvent } from "react";
import { CATEGORY_LABELS, type CardCategory } from "@/lib/cards";
import { CATEGORY_THEME } from "@/lib/categoryTheme";
import { cn } from "@/lib/cn";

type CardPileProps = {
  category: CardCategory;
  count: number;
  isDisabled: boolean;
  isLocked: boolean;
  onDraw: (category: CardCategory) => void;
};

export const CardPile = ({
  category,
  count,
  isDisabled,
  isLocked,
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
          : isLocked
            ? `${label} er låst til noen svarer riktig`
            : `Trekk ${label}, ${count} kort igjen`
      }
      className={cn(
        "group relative flex h-full min-h-28 w-full touch-manipulation flex-col items-center justify-center rounded-3xl p-3 text-left transition duration-200 landscape:min-h-0",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200",
        cannotDraw && "cursor-not-allowed",
        isLocked && "opacity-70",
        !cannotDraw && "hover:scale-[1.02] active:scale-[0.98]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-6 top-5 h-full rounded-2xl opacity-70",
          theme.pile,
          count < 2 && "hidden",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-4 top-3 h-full rounded-2xl opacity-85",
          theme.pile,
          count < 3 && "hidden",
        )}
      />
      <span
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-2xl border-4 border-white p-4 shadow-2xl",
          theme.pile,
          theme.pattern,
          theme.glow,
          theme.ink,
          isEmpty && "opacity-40 grayscale",
        )}
      >
        <span
          className={cn(
            "font-display text-xs uppercase tracking-[0.35em]",
            theme.inkMuted,
          )}
        >
          {label}
        </span>
        <span className="flex flex-col items-center gap-1">
          <span className="font-display text-5xl leading-none tracking-wide drop-shadow-md">
            {count}
          </span>
          <span className={cn("text-sm font-medium", theme.inkMuted)}>kort</span>
        </span>
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-widest",
            theme.inkMuted,
          )}
        >
          {isEmpty ? "Tom" : isLocked ? "Låst" : "Trekk"}
        </span>
      </span>
    </button>
  );
};
