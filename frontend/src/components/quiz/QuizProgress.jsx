import React from 'react';

export default function QuizProgress({ currentIndex, totalQuestions, answers = {} }) {
  return (
    <div className="flex items-center gap-2 w-full justify-between">
      <span className="text-xs font-black uppercase tracking-wider text-[#777777]">
        Soal {currentIndex + 1} Dari {totalQuestions}
      </span>

      <div className="flex items-center gap-2">
        {Array.from({ length: totalQuestions }).map((_, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[idx] !== undefined;

          let dotClass = 'bg-[#e5e5e5] border-[#afafaf] w-3 h-3';
          if (isCurrent) {
            dotClass = 'bg-[#58cc02] border-[#46a302] w-7 h-3.5 shadow-sm';
          } else if (isAnswered) {
            dotClass = 'bg-[#1cb0f6] border-[#1899d6] w-3 h-3';
          }

          return (
            <div
              key={idx}
              className={`rounded-full border-2 transition-all duration-200 ${dotClass}`}
            />
          );
        })}
      </div>
    </div>
  );
}
