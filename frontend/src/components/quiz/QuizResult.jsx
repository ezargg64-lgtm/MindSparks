import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, PlusCircle, CheckCircle2, XCircle, Lightbulb, Share2, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function QuizResult({ result, onRetake }) {
  const { score, totalQuestions, percentage, results, quizTitle, quizId } = result;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (percentage >= 70) {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Fallback
      }
    }
  }, [percentage]);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  let rankMessage = 'Tetap Semangat! Belajar lagi yuk!';
  let rankBadgeColor = 'bg-[#ffdfe0] text-[#ea2b2b] border-[#ff4b4b]';

  if (percentage === 100) {
    rankMessage = 'Sempurna! Kamu Master Materi Ini! 👑';
    rankBadgeColor = 'bg-[#fff4d0] text-[#e5b200] border-[#ffc800]';
  } else if (percentage >= 80) {
    rankMessage = 'Luar Biasa! Pemahaman Sangat Baik! 🌟';
    rankBadgeColor = 'bg-[#d7ffb8] text-[#46a302] border-[#58cc02]';
  } else if (percentage >= 60) {
    rankMessage = 'Bagus! Sedikit Lagi Mencapai Sempurna! 👍';
    rankBadgeColor = 'bg-[#ddf4ff] text-[#1899d6] border-[#1cb0f6]';
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Score Header Card */}
      <div className="card-duo p-8 text-center space-y-6 bg-white relative">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-[#fff4d0] border-2 border-[#ffc800] text-[#e5b200] border-b-4 border-b-[#e5b200] mb-2">
          <Trophy className="w-8 h-8 fill-current" />
        </div>

        <div>
          <span className={`inline-block text-xs font-black px-4 py-1 rounded-full border-2 ${rankBadgeColor} uppercase tracking-wider mb-2`}>
            {rankMessage}
          </span>
          <h1 className="text-3xl font-black text-[#4b4b4b]">{quizTitle || 'Hasil Kuis'}</h1>
        </div>

        {/* Circular Score Display */}
        <div className="flex items-center justify-center my-4">
          <div className="relative w-40 h-40 rounded-full border-4 border-[#58cc02] bg-[#d7ffb8]/30 flex flex-col items-center justify-center shadow-sm">
            <span className="text-5xl font-black text-[#58cc02]">
              {percentage}%
            </span>
            <span className="text-xs font-black text-[#46a302] uppercase tracking-wider mt-1">
              {score} / {totalQuestions} Benar
            </span>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={handleShare}
            className={`btn-duo-blue flex items-center gap-2 px-5 py-3 rounded-2xl text-xs uppercase tracking-wider ${
              copied ? 'bg-[#58cc02] border-[#46a302]' : ''
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Link Berhasil Disalin!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-white" />
                <span>Bagikan Kuis</span>
              </>
            )}
          </button>

          <button
            onClick={onRetake}
            className="btn-duo-ghost flex items-center gap-2 px-5 py-3 rounded-2xl text-xs uppercase tracking-wider"
          >
            <RefreshCw className="w-4 h-4 text-[#1cb0f6]" />
            <span>Coba Lagi</span>
          </button>

          <Link
            to="/"
            className="btn-duo-primary flex items-center gap-2 px-5 py-3 rounded-2xl text-xs uppercase tracking-wider"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Kuis Baru</span>
          </Link>
        </div>
      </div>

      {/* Detailed Review Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-[#4b4b4b] flex items-center gap-2">
          <span>Review Jawaban Soal</span>
          <span className="text-xs font-bold text-[#777777]">({results.length} Soal)</span>
        </h3>

        <div className="space-y-4">
          {results.map((res, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl border-2 transition-all ${
                res.isCorrect
                  ? 'bg-white border-[#58cc02] border-b-4 border-b-[#46a302]'
                  : 'bg-white border-[#ff4b4b] border-b-4 border-b-[#ea2b2b]'
              }`}
            >
              <div className="flex items-start gap-3">
                {res.isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-[#58cc02] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-[#ff4b4b] shrink-0 mt-0.5" />
                )}

                <div className="space-y-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#777777]">Soal {idx + 1}</span>
                    <span className={`text-xs font-extrabold px-3 py-0.5 rounded-full border ${
                      res.isCorrect ? 'bg-[#d7ffb8] text-[#46a302] border-[#58cc02]' : 'bg-[#ffdfe0] text-[#ea2b2b] border-[#ff4b4b]'
                    }`}>
                      {res.isCorrect ? 'Benar' : 'Salah'}
                    </span>
                  </div>

                  <p className="font-extrabold text-[#4b4b4b] text-lg">{res.questionText}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-bold">
                    {res.options.map((opt, oIdx) => {
                      const isUserSelected = res.selected === oIdx;
                      const isCorrectOpt = res.correct === oIdx;

                      let optStyle = 'bg-[#f7f7f7] border-2 border-[#e5e5e5] text-[#777777]';
                      if (isCorrectOpt) {
                        optStyle = 'bg-[#d7ffb8] border-2 border-[#58cc02] text-[#46a302]';
                      } else if (isUserSelected && !isCorrectOpt) {
                        optStyle = 'bg-[#ffdfe0] border-2 border-[#ff4b4b] text-[#ea2b2b]';
                      }

                      return (
                        <div key={oIdx} className={`p-3 rounded-2xl border flex items-center justify-between ${optStyle}`}>
                          <span>{opt}</span>
                          {isCorrectOpt && <span className="text-xs text-[#46a302] font-black ml-2">✓ Benar</span>}
                          {isUserSelected && !isCorrectOpt && <span className="text-xs text-[#ea2b2b] font-black ml-2">✕ Jawaban Anda</span>}
                        </div>
                      );
                    })}
                  </div>

                  {res.explanation && (
                    <div className="p-4 rounded-2xl bg-[#ddf4ff] border-2 border-[#1cb0f6] text-xs font-bold text-[#4b4b4b] flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-[#ffc800] fill-current shrink-0 mt-0.5" />
                      <span><strong className="text-[#1899d6]">Penjelasan:</strong> {res.explanation}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
