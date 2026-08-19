export const CATEGORY_THEME = {
  attack: {
    pile: "from-red-500 via-red-700 to-red-950 shadow-red-950/60",
    stripe: "bg-red-600",
    badge: "bg-red-700 text-red-50",
    glow: "shadow-[0_0_40px_rgba(185,28,28,0.35)]",
    pattern: "card-pattern-attack",
  },
  defense: {
    pile: "from-emerald-400 via-emerald-700 to-emerald-950 shadow-emerald-950/60",
    stripe: "bg-emerald-600",
    badge: "bg-emerald-700 text-emerald-50",
    glow: "shadow-[0_0_40px_rgba(4,120,87,0.35)]",
    pattern: "card-pattern-defense",
  },
  chaos: {
    pile: "from-amber-300 via-yellow-500 to-amber-800 shadow-amber-950/50",
    stripe: "bg-amber-400",
    badge: "bg-amber-400 text-amber-950",
    glow: "shadow-[0_0_40px_rgba(217,119,6,0.35)]",
    pattern: "card-pattern-chaos",
  },
  debuff: {
    pile: "from-violet-400 via-purple-700 to-purple-950 shadow-purple-950/60",
    stripe: "bg-violet-600",
    badge: "bg-violet-700 text-violet-50",
    glow: "shadow-[0_0_40px_rgba(109,40,217,0.35)]",
    pattern: "card-pattern-debuff",
  },
} as const;
