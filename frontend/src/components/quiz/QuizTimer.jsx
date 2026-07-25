import React from 'react';
import { Timer } from 'lucide-react';

export default function QuizTimer({ timeLeft, totalSeconds = 30 }) {
  const percentage = Math.max(0, Math.min(100, (timeLeft / totalSeconds) * 100));

  let colorClass = 'bg-[#58cc02]';
  let textClass = 'text-[#58cc02] font-black';

  if (timeLeft <= 5) {
    colorClass = 'bg-[#ff4b4b] animate-pulse';
    textClass = 'text-[#ff4b4b] font-black animate-bounce';
  } else if (timeLeft <= 10) {
    colorClass = 'bg-[#ffc800]';
    textClass = 'text-[#e5b200] font-black';
  }

  return (
    <div className="flex items-center gap-3 w-full sm:w-auto">
      <div className="flex items-center gap-1.5 font-bold text-sm">
        <Timer className={`w-5 h-5 ${textClass}`} />
        <span className={`${textClass} text-base transition-colors duration-200`}>{timeLeft}s</span>
      </div>

      <div className="flex-1 sm:w-36 h-4 bg-[#e5e5e5] rounded-full overflow-hidden p-0.5 border-2 border-[#afafaf]/40">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${colorClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
