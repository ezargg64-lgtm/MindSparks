import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks/useQuiz';
import { useTimer } from '../hooks/useTimer';
import QuizCard from '../components/quiz/QuizCard';
import QuizTimer from '../components/quiz/QuizTimer';
import QuizProgress from '../components/quiz/QuizProgress';
import QuizResult from '../components/quiz/QuizResult';
import { ArrowLeft, ArrowRight, Loader2, Send, Share2, Check } from 'lucide-react';

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    quiz,
    currentIndex,
    currentQuestion,
    answers,
    loading,
    submitting,
    error,
    result,
    loadQuiz,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    submitQuiz,
  } = useQuiz();

  const [showFeedback, setShowFeedback] = useState(false);
  const [copied, setCopied] = useState(false);

  // Time's up handler
  const handleTimeUp = useCallback(() => {
    if (!showFeedback && currentQuestion) {
      setShowFeedback(true);
    }
  }, [showFeedback, currentQuestion]);

  const { timeLeft, startTimer, pauseTimer, resetTimer } = useTimer(30, handleTimeUp);

  useEffect(() => {
    if (id) loadQuiz(id);
  }, [id, loadQuiz]);

  // Reset timer on question change
  useEffect(() => {
    if (quiz && currentQuestion) {
      setShowFeedback(false);
      resetTimer();
    }
  }, [quiz, currentIndex, currentQuestion, resetTimer]);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Handle option selection
  const handleSelectOption = (optionIndex) => {
    selectAnswer(currentIndex, optionIndex);
    setShowFeedback(true);
    pauseTimer();
  };

  // Handle next / finish
  const handleNext = () => {
    if (currentIndex < (quiz?.questions?.length || 0) - 1) {
      nextQuestion();
    } else {
      submitQuiz(id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-[#58cc02]" />
        <p className="text-[#4b4b4b] font-extrabold text-lg">Memuat kuis...</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="card-duo p-8 text-center space-y-4 max-w-md mx-auto my-12 bg-white">
        <h3 className="text-xl font-black text-[#ff4b4b]">Kuis Tidak Ditemukan</h3>
        <p className="text-sm font-bold text-[#777777]">{error || 'Kuis tidak dapat dimuat atau telah dihapus.'}</p>
        <button
          onClick={() => navigate('/')}
          className="btn-duo-primary px-6 py-2.5 rounded-2xl text-sm"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  // Show final results screen if submitted
  if (result) {
    return <QuizResult result={{ ...result, quizId: id }} onRetake={() => window.location.reload()} />;
  }

  const isLastQuestion = currentIndex === quiz.questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      {/* Quiz Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b-2 border-[#e5e5e5]">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1 text-xs text-[#777777] font-bold hover:text-[#4b4b4b] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Beranda</span>
            </button>
            <span className="text-[#afafaf]">•</span>
            <button
              onClick={handleShare}
              className="flex items-center gap-1 text-xs text-[#1cb0f6] font-bold hover:underline"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#58cc02]" />
                  <span className="text-[#58cc02]">Link Disalin!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Bagikan Link</span>
                </>
              )}
            </button>
          </div>
          <h1 className="text-xl font-black text-[#4b4b4b] line-clamp-1">{quiz.title}</h1>
        </div>

        <QuizTimer timeLeft={timeLeft} totalSeconds={30} />
      </div>

      {/* Progress Dots */}
      <QuizProgress
        currentIndex={currentIndex}
        totalQuestions={quiz.questions.length}
        answers={answers}
      />

      {/* Main Question Card */}
      <QuizCard
        question={currentQuestion}
        selectedIndex={answers[currentIndex]}
        showFeedback={showFeedback}
        onSelectOption={handleSelectOption}
      />

      {/* Bottom Navigation Control Bar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className={`btn-duo-ghost flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm ${
            currentIndex === 0
              ? 'opacity-40 cursor-not-allowed text-[#afafaf]'
              : 'text-[#4b4b4b]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <button
          onClick={handleNext}
          disabled={submitting}
          className="btn-duo-primary flex items-center gap-2 px-6 py-2.5 rounded-2xl text-sm uppercase tracking-wider"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Mengirim...</span>
            </>
          ) : isLastQuestion ? (
            <>
              <span>Selesaikan Kuis</span>
              <Send className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>Selanjutnya</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
