const supabaseService = require('../services/supabaseService');

/**
 * GET /api/history
 * Fetches list of previously created quizzes & past attempts
 */
async function getHistory(req, res, next) {
  try {
    const limit = parseInt(req.query.limit, 10) || 20;
    const offset = parseInt(req.query.offset, 10) || 0;

    const historyData = await supabaseService.getHistory(limit, offset);

    res.status(200).json({
      success: true,
      ...historyData,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getHistory };
