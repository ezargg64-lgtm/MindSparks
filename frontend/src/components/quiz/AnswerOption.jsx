import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function AnswerOption({
  optionText,
  index,
  isSelected,
  showFeedback,
  isCorrect,
  onSelect,
  disabled,
}) {
  const letters = ['A', 'B', 'C', 'D'];
  const letter = letters[index % 4];

  let styleClasses = 'bg-white hover:bg-[#f7f7f7] border-2 border-[#e5e5e5] border-b-4 border-b-[#e5e5e5] text-[#4b4b4b] hover:border-[#1cb0f6]';

  if (showFeedback) {
    if (isCorrect) {
      styleClasses = 'bg-[#d7ffb8] border-2 border-[#58cc02] border-b-4 border-b-[#46a302] text-[#46a302] animate-correct-pulse';
    } else if (isSelected && !isCorrect) {
      styleClasses = 'bg-[#ffdfe0] border-2 border-[#ff4b4b] border-b-4 border-b-[#ea2b2b] text-[#ea2b2b] animate-shake';
    } else {
      styleClasses = 'bg-[#f7f7f7] border-2 border-[#e5e5e5] text-[#afafaf] opacity-50';
    }
  } else if (isSelected) {
    styleClasses = 'bg-[#ddf4ff] border-2 border-[#1cb0f6] border-b-4 border-b-[#1899d6] text-[#1899d6] font-extrabold';
  }

  return (
    <button
      type="button"
      onClick={() => !disabled && onSelect(index)}
      disabled={disabled}
      className={`w-full text-left p-4 rounded-2xl font-bold text-base flex items-start gap-3.5 transition-all duration-150 ${styleClasses}`}
    >
      <span
        className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm shrink-0 transition-colors ${
          showFeedback && isCorrect
            ? 'bg-[#58cc02] text-white'
            : showFeedback && isSelected && !isCorrect
            ? 'bg-[#ff4b4b] text-white'
            : isSelected
            ? 'bg-[#1cb0f6] text-white'
            : 'bg-[#f7f7f7] text-[#777777] border-2 border-[#e5e5e5]'
        }`}
      >
        {letter}
      </span>

      <span className="flex-1 mt-0.5 leading-relaxed">{optionText}</span>

      {showFeedback && isCorrect && (
        <CheckCircle2 className="w-6 h-6 text-[#58cc02] shrink-0 mt-0.5" />
      )}
      {showFeedback && isSelected && !isCorrect && (
        <XCircle className="w-6 h-6 text-[#ff4b4b] shrink-0 mt-0.5" />
      )}
    </button>
  );
}
