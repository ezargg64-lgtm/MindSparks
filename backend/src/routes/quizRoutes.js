const express = require('express');
const { getQuiz, submitAttempt } = require('../controllers/quizController');

const router = express.Router();

router.get('/:id', getQuiz);
router.post('/:id/attempt', submitAttempt);

module.exports = router;
