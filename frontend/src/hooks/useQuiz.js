import { useState, useCallback } from 'react';
import { fetchQuizById, submitQuizAttempt } from '../services/api';

export function useQuiz() {
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { 0: optionIndex }
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const loadQuiz = useCallback(async (quizId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchQuizById(quizId);
      if (data.success && data.quiz) {
        setQuiz(data.quiz);
        setCurrentIndex(0);
        setAnswers({});
        setResult(null);
      } else {
        setError(data.error || 'Gagal memuat kuis.');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Terjadi kesalahan saat memuat kuis.');
    } finally {
      setLoading(false);
    }
  }, []);

  const selectAnswer = useCallback((questionIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (quiz && currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [quiz, currentIndex]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const submitQuiz = useCallback(async (quizId) => {
    setSubmitting(true);
    setError(null);
    try {
      const data = await submitQuizAttempt(quizId, answers);
      if (data.success) {
        setResult(data);
        return data;
      } else {
        setError(data.error || 'Gagal mengirim hasil kuis.');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Terjadi kesalahan saat mengirim hasil.');
    } finally {
      setSubmitting(false);
    }
  }, [answers]);

  return {
    quiz,
    currentIndex,
    currentQuestion: quiz?.questions[currentIndex],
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
  };
}
