import React from 'react';
import AnswerOption from './AnswerOption';
import { HelpCircle, Lightbulb } from 'lucide-react';

export default function QuizCard({
  question,
  selectedIndex,
  showFeedback,
  onSelectOption,
}) {
  if (!question) return null;

  return (
    <div className="card-duo p-6 sm:p-8 space-y-6 shadow-sm">
      {/* Question Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#1cb0f6] text-xs font-black uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Pertanyaan Kuis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-[#4b4b4b] leading-relaxed">
          {question.questionText}
        </h2>
      </div>

      {/* Answer Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
        {question.options.map((option, idx) => (
          <AnswerOption
            key={idx}
            index={idx}
            optionText={option}
            isSelected={selectedIndex === idx}
            showFeedback={showFeedback}
            isCorrect={idx === question.correctAnswer}
            onSelect={onSelectOption}
            disabled={showFeedback}
          />
        ))}
      </div>

      {/* Explanation Box (Revealed after feedback) */}
      {showFeedback && question.explanation && (
        <div className="p-5 rounded-2xl bg-[#ddf4ff] border-2 border-[#1cb0f6] border-b-4 border-b-[#1899d6] text-[#4b4b4b] text-sm space-y-1.5 animate-fadeIn">
          <div className="flex items-center gap-2 font-extrabold text-[#1899d6]">
            <Lightbulb className="w-5 h-5 text-[#ffc800] fill-current" />
            <span>Penjelasan Solusi:</span>
          </div>
          <p className="leading-relaxed font-bold text-[#4b4b4b]">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
