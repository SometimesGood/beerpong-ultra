"use client";

type StartScreenProps = {
  onStart: () => void;
};

export const StartScreen = ({ onStart }: StartScreenProps) => {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-sm uppercase tracking-[0.45em] text-amber-200/80">
        3 mot 3
      </p>
      <h1 className="mt-3 font-display text-6xl leading-none tracking-wide text-amber-50 sm:text-7xl">
        Beer Pong
        <span className="block text-amber-300">Ultra</span>
      </h1>
      <p className="mt-5 max-w-sm text-lg text-amber-100/75">
        Digital kortstokk til kapteinen. Trykk på en bunke, snu kortet, spill
        videre.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-10 min-h-16 w-full max-w-xs touch-manipulation rounded-2xl bg-amber-300 px-6 py-4 font-display text-2xl tracking-wide text-amber-950 shadow-lg shadow-amber-900/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
      >
        Start runden
      </button>
    </main>
  );
};
