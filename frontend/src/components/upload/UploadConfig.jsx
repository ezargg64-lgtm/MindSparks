import React from 'react';
import { HelpCircle, Zap } from 'lucide-react';

export default function UploadConfig({ questionCount, setQuestionCount, difficulty, setDifficulty }) {
  const counts = [5, 10, 15];
  const difficulties = [
    { id: 'easy', label: 'Mudah', desc: 'Fakta langsung' },
    { id: 'medium', label: 'Sedang', desc: 'Pemahaman konsep' },
    { id: 'hard', label: 'Sulit', desc: 'Inferensi & analisis' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl bg-[#f7f7f7] border-2 border-[#e5e5e5]">
      {/* Question Count Selector */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-extrabold text-[#4b4b4b] uppercase tracking-wider">
          <HelpCircle className="w-4 h-4 text-[#1cb0f6]" />
          <span>Jumlah Soal</span>
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {counts.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setQuestionCount(count)}
              className={`py-3 px-3 rounded-2xl font-extrabold text-sm transition-all duration-150 ${
                questionCount === count
                  ? 'bg-[#58cc02] text-white border-b-4 border-[#46a302] shadow-sm'
                  : 'bg-white text-[#777777] border-2 border-[#e5e5e5] border-b-4 border-b-[#e5e5e5] hover:bg-[#f0f0f0]'
              }`}
            >
              {count} Soal
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-extrabold text-[#4b4b4b] uppercase tracking-wider">
          <Zap className="w-4 h-4 text-[#ffc800]" />
          <span>Tingkat Kesulitan</span>
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {difficulties.map((diff) => (
            <button
              key={diff.id}
              type="button"
              onClick={() => setDifficulty(diff.id)}
              className={`py-2.5 px-2 rounded-2xl font-extrabold text-sm transition-all duration-150 flex flex-col items-center justify-center ${
                difficulty === diff.id
                  ? 'bg-[#1cb0f6] text-white border-b-4 border-[#1899d6] shadow-sm'
                  : 'bg-white text-[#777777] border-2 border-[#e5e5e5] border-b-4 border-b-[#e5e5e5] hover:bg-[#f0f0f0]'
              }`}
            >
              <span>{diff.label}</span>
              <span className="text-[10px] opacity-90 font-bold">{diff.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
