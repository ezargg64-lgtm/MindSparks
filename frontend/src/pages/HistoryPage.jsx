import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchHistory } from '../services/api';
import { formatDate } from '../utils/formatters';
import { History, Play, PlusCircle, Loader2, FileText, CheckCircle2, Share2, Check } from 'lucide-react';

export default function HistoryPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    async function loadHistory() {
      try {
        const data = await fetchHistory(30, 0);
        if (data.success) {
          setQuizzes(data.quizzes || []);
        } else {
          setError(data.error || 'Gagal memuat riwayat.');
        }
      } catch (err) {
        setError(err.message || 'Terjadi kesalahan saat memuat riwayat kuis.');
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, []);

  const handleShareQuiz = (quizId) => {
    const origin = window.location.origin;
    const url = `${origin}/quiz/${quizId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(quizId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getDifficultyBadgeClass = (difficulty) => {
    switch ((difficulty || '').toLowerCase()) {
      case 'easy':
        return 'bg-[#d7ffb8] text-[#46a302] border-[#58cc02]';
      case 'hard':
        return 'bg-[#ffdfe0] text-[#ea2b2b] border-[#ff4b4b]';
      case 'medium':
      default:
        return 'bg-[#fff4d0] text-[#e5b200] border-[#ffc800]';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-[#58cc02]" />
        <p className="text-[#4b4b4b] font-extrabold text-lg">Memuat riwayat kuis...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#e5e5e5]">
        <div>
          <div className="flex items-center gap-2 text-[#1cb0f6] text-xs font-black uppercase tracking-wider mb-1">
            <History className="w-4 h-4" />
            <span>Arsip Pembelajaran</span>
          </div>
          <h1 className="text-3xl font-black text-[#4b4b4b]">Riwayat Kuis Anda</h1>
        </div>

        <Link
          to="/"
          className="btn-duo-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs uppercase tracking-wider shrink-0 shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Buat Kuis Baru</span>
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-[#ffdfe0] border-2 border-[#ff4b4b] text-[#ea2b2b] text-sm font-bold">
          {error}
        </div>
      )}

      {quizzes.length === 0 ? (
        <div className="card-duo p-12 text-center space-y-4 bg-white">
          <div className="w-16 h-16 rounded-3xl bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#1cb0f6] flex items-center justify-center mx-auto">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-[#4b4b4b]">Belum Ada Riwayat Kuis</h3>
          <p className="text-sm font-bold text-[#777777] max-w-sm mx-auto">
            Upload dokumen pertama Anda atau coba topik sampel untuk menghasilkan kuis interaktif secara otomatis.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="btn-duo-primary inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm uppercase tracking-wider"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Mulai Kuis Pertama</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {quizzes.map((quiz) => {
            const latestAttempt = quiz.attempts && quiz.attempts.length > 0 ? quiz.attempts[quiz.attempts.length - 1] : null;
            const isCopied = copiedId === quiz.id;

            return (
              <div
                key={quiz.id}
                className="card-duo p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-black px-3 py-0.5 rounded-xl border-2 uppercase tracking-wider ${getDifficultyBadgeClass(quiz.difficulty)}`}>
                      {quiz.difficulty}
                    </span>
                    <span className="text-xs text-[#777777] font-bold">
                      {quiz.questionCount} Soal • {formatDate(quiz.createdAt)}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-[#4b4b4b] text-xl">{quiz.title}</h3>

                  <div className="flex items-center gap-2 text-xs font-bold text-[#777777]">
                    <span>Sumber: {quiz.sourceFilename || 'Dokumen'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#e5e5e5]">
                  {latestAttempt ? (
                    <div className="text-right mr-2">
                      <div className="text-xs text-[#777777] font-bold">Skor Terakhir</div>
                      <div className="text-xl font-black text-[#58cc02] flex items-center gap-1">
                        <CheckCircle2 className="w-5 h-5 text-[#58cc02]" />
                        <span>{latestAttempt.percentage}%</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs font-black text-[#e5b200] bg-[#fff4d0] px-3 py-1 rounded-xl border-2 border-[#ffc800] mr-2">
                      Belum Dikirim
                    </span>
                  )}

                  <button
                    onClick={() => handleShareQuiz(quiz.id)}
                    title="Bagikan Link Kuis"
                    className={`btn-duo-ghost p-2.5 rounded-2xl flex items-center justify-center shrink-0 ${
                      isCopied ? 'bg-[#58cc02] text-white border-[#58cc02]' : ''
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-[#58cc02]" />
                    ) : (
                      <Share2 className="w-4 h-4 text-[#1cb0f6]" />
                    )}
                  </button>

                  <Link
                    to={`/quiz/${quiz.id}`}
                    className="btn-duo-blue flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs uppercase tracking-wider shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mainkan</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
