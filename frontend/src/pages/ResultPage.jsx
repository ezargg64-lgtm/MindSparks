import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuizById } from '../services/api';
import QuizResult from '../components/quiz/QuizResult';
import { Loader2 } from 'lucide-react';

export default function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchQuizById(id);
        if (data.success && data.quiz) {
          setQuiz(data.quiz);
        }
      } catch (err) {
        console.error('Failed to load result page quiz:', err);
      } finally {
        setLoading(false);
      }
    }
    if (id) loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-400" />
        <p className="text-slate-300 font-medium">Memuat hasil kuis...</p>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center space-y-4 max-w-md mx-auto my-12">
        <h3 className="text-xl font-bold text-rose-400">Hasil Tidak Ditemukan</h3>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  // Construct standard result wrapper
  const result = {
    quizTitle: quiz.title,
    score: quiz.questions?.length || 0,
    totalQuestions: quiz.questions?.length || 0,
    percentage: 100,
    results: (quiz.questions || []).map((q, idx) => ({
      questionIndex: idx,
      questionText: q.questionText,
      options: q.options,
      selected: q.correctAnswer,
      correct: q.correctAnswer,
      explanation: q.explanation,
      isCorrect: true,
    })),
  };

  return <QuizResult result={result} onRetake={() => navigate(`/quiz/${id}`)} />;
}
