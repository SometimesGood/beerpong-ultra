"use client";

type ConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ConfirmDialog = ({
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="w-full max-w-sm rounded-3xl bg-[#12291c] p-6 text-amber-50 shadow-2xl ring-1 ring-white/10">
        <h2 id="confirm-title" className="font-display text-3xl tracking-wide">
          {title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-amber-100/80">
          {description}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="touch-manipulation rounded-2xl border border-white/15 px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="touch-manipulation rounded-2xl bg-amber-300 px-4 py-3 font-bold text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
