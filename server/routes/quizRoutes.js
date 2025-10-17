const express = require('express');
const { getQuestions, submitQuiz } = require('../controllers/quizController');

const router = express.Router();

// GET /api/questions - Fetch questions by category and difficulty
router.get('/questions', getQuestions);

// POST /api/submit - Submit quiz answers and get results
router.post('/submit', submitQuiz);

module.exports = router;
