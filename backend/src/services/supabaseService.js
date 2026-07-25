const supabase = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// In-memory store fallback when Supabase DB is offline or unconfigured
const memoryStore = {
  quizzes: new Map(),
  questions: new Map(), // quizId -> array of question objects
  attempts: new Map(), // quizId -> array of attempt objects
};

class SupabaseService {
  /**
   * Save a newly generated quiz and its questions
   */
  async createQuiz({ title, sourceFilename, sourceType, questionCount, difficulty, questions }) {
    const quizId = uuidv4();
    const now = new Date().toISOString();

    if (supabase) {
      try {
        const { data: quizData, error: quizError } = await supabase
          .from('quizzes')
          .insert([
            {
              id: quizId,
              title,
              source_filename: sourceFilename,
              source_type: sourceType,
              question_count: questionCount,
              difficulty,
              created_at: now,
              updated_at: now,
            },
          ])
          .select()
          .single();

        if (quizError) throw quizError;

        const formattedQuestions = questions.map(q => ({
          id: uuidv4(),
          quiz_id: quizId,
          question_text: q.question,
          options: q.options,
          correct_answer: q.answer,
          explanation: q.explanation || '',
          created_at: now,
        }));

        const { error: qError } = await supabase
          .from('questions')
          .insert(formattedQuestions);

        if (qError) throw qError;

        return { quizId, title, questionCount, createdAt: now };
      } catch (err) {
        console.warn('⚠️ Supabase insert failed, using memory store fallback:', err.message);
      }
    }

    // Memory store fallback
    const newQuiz = {
      id: quizId,
      title,
      source_filename: sourceFilename,
      source_type: sourceType,
      question_count: questionCount,
      difficulty,
      created_at: now,
      updated_at: now,
    };

    memoryStore.quizzes.set(quizId, newQuiz);

    const formattedQuestions = questions.map(q => ({
      id: uuidv4(),
      quiz_id: quizId,
      question_text: q.question,
      options: q.options,
      correct_answer: q.answer,
      explanation: q.explanation || '',
      created_at: now,
    }));

    memoryStore.questions.set(quizId, formattedQuestions);
    memoryStore.attempts.set(quizId, []);

    return { quizId, title, questionCount, createdAt: now };
  }

  /**
   * Get a quiz by ID with all its questions
   */
  async getQuizById(quizId) {
    if (supabase) {
      try {
        const { data: quiz, error: quizError } = await supabase
          .from('quizzes')
          .select('*')
          .eq('id', quizId)
          .single();

        if (quizError || !quiz) throw quizError || new Error('Quiz not found');

        const { data: questions, error: qError } = await supabase
          .from('questions')
          .select('*')
          .eq('quiz_id', quizId);

        if (qError) throw qError;

        return {
          id: quiz.id,
          title: quiz.title,
          sourceFilename: quiz.source_filename,
          sourceType: quiz.source_type,
          questionCount: quiz.question_count,
          difficulty: quiz.difficulty,
          createdAt: quiz.created_at,
          questions: questions.map(q => ({
            id: q.id,
            questionText: q.question_text,
            options: q.options,
            correctAnswer: q.correct_answer,
            explanation: q.explanation,
          })),
        };
      } catch (err) {
        console.warn(`⚠️ Supabase lookup failed for quiz ${quizId}, checking memory store:`, err.message);
      }
    }

    // Memory store fallback
    const quiz = memoryStore.quizzes.get(quizId);
    if (!quiz) return null;

    const questions = memoryStore.questions.get(quizId) || [];

    return {
      id: quiz.id,
      title: quiz.title,
      sourceFilename: quiz.source_filename,
      sourceType: quiz.source_type,
      questionCount: quiz.question_count,
      difficulty: quiz.difficulty,
      createdAt: quiz.created_at,
      questions: questions.map(q => ({
        id: q.id,
        questionText: q.question_text,
        options: q.options,
        correctAnswer: q.correct_answer,
        explanation: q.explanation,
      })),
    };
  }

  /**
   * Save a quiz attempt
   */
  async saveAttempt(quizId, userAnswers, sessionId = 'anon-session') {
    const quiz = await this.getQuizById(quizId);
    if (!quiz) throw new Error('Quiz not found');

    let score = 0;
    const totalQuestions = quiz.questions.length;
    const results = [];

    quiz.questions.forEach((q, idx) => {
      const selected = userAnswers[idx] !== undefined ? parseInt(userAnswers[idx], 10) : null;
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) score++;

      results.push({
        questionIndex: idx,
        questionText: q.questionText,
        options: q.options,
        selected,
        correct: q.correctAnswer,
        explanation: q.explanation,
        isCorrect,
      });
    });

    const percentage = Math.round((score / totalQuestions) * 100);
    const attemptId = uuidv4();
    const completedAt = new Date().toISOString();

    if (supabase) {
      try {
        await supabase.from('quiz_attempts').insert([
          {
            id: attemptId,
            quiz_id: quizId,
            score,
            total_questions: totalQuestions,
            answers: userAnswers,
            completed_at: completedAt,
            session_id: sessionId,
          },
        ]);
      } catch (err) {
        console.warn('⚠️ Supabase attempt save failed, falling back to memory store:', err.message);
      }
    }

    const attemptRecord = {
      id: attemptId,
      quiz_id: quizId,
      score,
      total_questions: totalQuestions,
      percentage,
      answers: userAnswers,
      completed_at: completedAt,
    };

    const currentAttempts = memoryStore.attempts.get(quizId) || [];
    currentAttempts.push(attemptRecord);
    memoryStore.attempts.set(quizId, currentAttempts);

    return {
      attemptId,
      quizId,
      quizTitle: quiz.title,
      score,
      totalQuestions,
      percentage,
      results,
      completedAt,
    };
  }

  /**
   * Get quiz history
   */
  async getHistory(limit = 20, offset = 0) {
    if (supabase) {
      try {
        const { data: quizzes, error } = await supabase
          .from('quizzes')
          .select('*, quiz_attempts(*)')
          .order('created_at', { ascending: false })
          .range(offset, offset + limit - 1);

        if (!error && quizzes) {
          return {
            quizzes: quizzes.map(q => ({
              id: q.id,
              title: q.title,
              sourceFilename: q.source_filename,
              sourceType: q.source_type,
              questionCount: q.question_count,
              difficulty: q.difficulty,
              createdAt: q.created_at,
              attempts: (q.quiz_attempts || []).map(a => ({
                id: a.id,
                score: a.score,
                totalQuestions: a.total_questions,
                percentage: Math.round((a.score / a.total_questions) * 100),
                completedAt: a.completed_at,
              })),
            })),
            total: quizzes.length,
          };
        }
      } catch (err) {
        console.warn('⚠️ Supabase history query failed, returning memory store history:', err.message);
      }
    }

    // Memory store fallback
    const allQuizzes = Array.from(memoryStore.quizzes.values()).sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    const paged = allQuizzes.slice(offset, offset + limit);

    return {
      quizzes: paged.map(q => {
        const attempts = memoryStore.attempts.get(q.id) || [];
        return {
          id: q.id,
          title: q.title,
          sourceFilename: q.source_filename,
          sourceType: q.source_type,
          questionCount: q.question_count,
          difficulty: q.difficulty,
          createdAt: q.created_at,
          attempts: attempts.map(a => ({
            id: a.id,
            score: a.score,
            totalQuestions: a.total_questions,
            percentage: Math.round((a.score / a.total_questions) * 100),
            completedAt: a.completed_at,
          })),
        };
      }),
      total: allQuizzes.length,
    };
  }
}

module.exports = new SupabaseService();
