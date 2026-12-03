"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { QUIZ_TOPIC_LABELS, type QuizQuestion } from "@/lib/quiz";

type QuizPanelProps = {
  question: QuizQuestion;
  askedCount: number;
  onCorrect: () => void;
  onWrong: () => void;
  onSkip: () => void;
  onClose: () => void;
};

export const QuizPanel = ({
  question,
  askedCount,
  onCorrect,
  onWrong,
  onSkip,
  onClose,
}: QuizPanelProps) => {
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);

  useEffect(() => {
    setIsAnswerVisible(false);
  }, [question.id]);

  const handleShowAnswer = () => {
    setIsAnswerVisible(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#07150e] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-question"
    >
      <div className="flex items-center justify-between px-4">
        <p className="font-display text-xs uppercase tracking-[0.35em] text-amber-200/70">
          Julebordquiz
        </p>
        <button
          type="button"
          onClick={onClose}
          className="touch-manipulation rounded-xl px-3 py-2 text-sm font-semibold text-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
        >
          Lukk
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-5 py-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
          {QUIZ_TOPIC_LABELS[question.topic]}
          <span className="text-amber-100/50">
            {" "}
            · spørsmål {askedCount + 1}
          </span>
        </p>
        <h2
          id="quiz-question"
          className="mt-4 font-display text-4xl leading-tight tracking-wide text-amber-50 sm:text-5xl"
        >
          {question.question}
        </h2>

        {question.flag ? (
          <Image
            src={`/flags/${question.flag}.svg`}
            alt="Flagget det spørres om"
            width={640}
            height={480}
            unoptimized
            priority
            className="mx-auto mt-6 h-auto max-h-[34vh] w-full max-w-md rounded-lg object-contain shadow-lg shadow-black/40"
          />
        ) : null}

        {isAnswerVisible ? (
          <div className="mt-6 rounded-3xl bg-amber-300 px-5 py-4 text-amber-950">
            <p className="text-xs font-bold uppercase tracking-[0.25em]">
              Fasit
            </p>
            <p className="mt-1 font-display text-3xl leading-tight tracking-wide">
              {question.answer}
            </p>
            {question.hostNote ? (
              <p className="mt-2 text-sm leading-relaxed text-amber-950/80">
                {question.hostNote}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="grid gap-3 px-4">
        {isAnswerVisible ? null : (
          <button
            type="button"
            onClick={handleShowAnswer}
            className="touch-manipulation rounded-2xl border border-amber-200/30 px-4 py-4 text-lg font-semibold text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            Vis fasit
          </button>
        )}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onWrong}
            className="touch-manipulation rounded-2xl bg-red-600 px-4 py-4 text-lg font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            Feil
          </button>
          <button
            type="button"
            onClick={onCorrect}
            className="touch-manipulation rounded-2xl bg-amber-300 px-4 py-4 text-lg font-bold text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
          >
            Riktig
          </button>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="touch-manipulation rounded-2xl px-4 py-3 text-sm font-semibold text-amber-100/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
        >
          Bytt spørsmål
        </button>
      </div>
    </div>
  );
};
