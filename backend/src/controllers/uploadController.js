const documentParser = require('../services/documentParser');
const { generateQuiz } = require('../services/quizGenerator');
const supabaseService = require('../services/supabaseService');

/**
 * Handles document upload & AI quiz generation
 * Supports uploaded file (PDF/DOCX/TXT) via Multer RAM buffer OR direct sample text
 */
async function handleUpload(req, res, next) {
  try {
    let extractedText = '';
    let sourceFilename = 'Untitled Document';
    let sourceType = 'txt';

    // 1. Check if user provided direct sample/raw text
    if (req.body.rawText && req.body.rawText.trim().length > 20) {
      extractedText = req.body.rawText.trim();
      sourceFilename = req.body.sampleTitle || 'Sample Topic Text';
      sourceType = 'txt';
    } 
    // 2. Check if user uploaded a file buffer via Multer
    else if (req.file) {
      sourceFilename = req.file.originalname;
      const ext = sourceFilename.toLowerCase().split('.').pop();
      sourceType = ['pdf', 'docx', 'txt'].includes(ext) ? ext : 'txt';

      extractedText = await documentParser.parseBuffer(
        req.file.buffer,
        req.file.mimetype,
        req.file.originalname
      );
    } else {
      return res.status(400).json({
        success: false,
        error: 'Please upload a PDF, DOCX, or TXT file, or choose a sample topic.',
      });
    }

    // 3. Extract parameters
    const questionCount = parseInt(req.body.questionCount, 10) || 5;
    const difficulty = req.body.difficulty || 'medium';

    // Derive clean title from filename
    let title = sourceFilename.replace(/\.[^/.]+$/, '');
    if (title.length > 50) {
      title = title.substring(0, 47) + '...';
    }

    // 4. Generate Quiz Questions using Gemini AI (with retry & fallback)
    const questions = await generateQuiz(extractedText, {
      questionCount,
      difficulty,
    });

    // 5. Save Quiz & Questions to Supabase / Memory Store
    const savedQuiz = await supabaseService.createQuiz({
      title,
      sourceFilename,
      sourceType,
      questionCount: questions.length,
      difficulty,
      questions,
    });

    // 6. Return response
    res.status(200).json({
      success: true,
      quizId: savedQuiz.quizId,
      title: savedQuiz.title,
      questionCount: savedQuiz.questionCount,
      difficulty,
      message: 'Quiz generated successfully!',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { handleUpload };
