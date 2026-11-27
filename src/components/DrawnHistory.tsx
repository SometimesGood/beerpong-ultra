"use client";

import { CATEGORY_LABELS, getCardById } from "@/lib/cards";
import { CATEGORY_THEME } from "@/lib/categoryTheme";
import { cn } from "@/lib/cn";

type DrawnHistoryProps = {
  drawnIds: string[];
};

export const DrawnHistory = ({ drawnIds }: DrawnHistoryProps) => {
  if (drawnIds.length === 0) {
    return (
      <p className="px-1 text-center text-sm text-amber-100/60">
        Ingen kort brukt ennå
      </p>
    );
  }

  return (
    <section aria-label="Trukne kort" className="w-full">
      <h2 className="mb-2 px-1 font-display text-sm uppercase tracking-[0.25em] text-amber-100/70">
        Trukne kort ({drawnIds.length})
      </h2>
      <ul className="flex max-h-20 gap-2 overflow-x-auto pb-1">
        {drawnIds.map((id, index) => {
          const card = getCardById(id);

          if (!card) {
            return null;
          }

          const theme = CATEGORY_THEME[card.category];

          return (
            <li
              key={`${card.id}-${index}`}
              className="min-w-40 shrink-0 rounded-xl bg-black/25 px-3 py-2"
            >
              <p
                className={cn(
                  "inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest",
                  theme.badge,
                )}
              >
                {CATEGORY_LABELS[card.category]}
              </p>
              <p className="mt-1 font-display text-lg leading-tight tracking-wide text-amber-50">
                {card.title}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
