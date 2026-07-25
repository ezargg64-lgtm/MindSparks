const supabaseService = require('../services/supabaseService');

/**
 * GET /api/quizzes/:id
 * Retrieves quiz data and all questions
 */
async function getQuiz(req, res, next) {
  try {
    const { id } = req.params;
    const quiz = await supabaseService.getQuizById(id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found',
      });
    }

    res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/quizzes/:id/attempt
 * Saves user attempt and calculates score
 */
async function submitAttempt(req, res, next) {
  try {
    const { id } = req.params;
    const { answers, sessionId } = req.body;

    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({
        success: false,
        error: 'Answers object is required',
      });
    }

    const result = await supabaseService.saveAttempt(id, answers, sessionId || 'anon-session');

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getQuiz, submitAttempt };
