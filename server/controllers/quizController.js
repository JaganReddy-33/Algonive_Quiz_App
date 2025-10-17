const Question = require('../models/Question');

// Get questions based on category and difficulty
const getQuestions = async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    
    // Validate required parameters
    if (!category || !difficulty) {
      return res.status(400).json({
        success: false,
        message: 'Category and difficulty are required'
      });
    }

    // Validate category and difficulty values
    const validCategories = ['Web Dev', 'Math', 'GK'];
    const validDifficulties = ['Easy', 'Medium', 'Hard'];
    
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category. Must be one of: Web Dev, Math, GK'
      });
    }
    
    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid difficulty. Must be one of: Easy, Medium, Hard'
      });
    }

    // Fetch questions from database
    const questions = await Question.find({ category, difficulty });
    
    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No questions found for the specified category and difficulty'
      });
    }

    // Shuffle questions to randomize order
    const shuffledQuestions = shuffleArray(questions);

    res.json({
      success: true,
      data: {
        questions: shuffledQuestions,
        totalQuestions: questions.length
      }
    });

  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Submit quiz answers and calculate score
const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body;
    
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Answers array is required'
      });
    }

    // Fetch all questions that were answered
    const questionIds = answers.map(answer => answer.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });
    
    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No questions found for the provided answers'
      });
    }

    // Create a map for quick lookup
    const questionMap = {};
    questions.forEach(q => {
      questionMap[q._id.toString()] = q;
    });

    // Calculate score and detailed results
    let correctAnswers = 0;
    const detailedResults = [];
    let totalQuestions = answers.length;

    answers.forEach((answer, index) => {
      const question = questionMap[answer.questionId];
      if (!question) {
        detailedResults.push({
          questionId: answer.questionId,
          isCorrect: false,
          userAnswer: answer.selectedOption,
          correctAnswer: 'Question not found',
          explanation: 'Question could not be found in database'
        });
        return;
      }

      const isCorrect = answer.selectedOption === question.correctOption;
      if (isCorrect) {
        correctAnswers++;
      }

      detailedResults.push({
        questionId: answer.questionId,
        questionText: question.questionText,
        isCorrect,
        userAnswer: answer.selectedOption,
        correctAnswer: question.correctOption,
        explanation: isCorrect ? 'Correct!' : `The correct answer was: ${question.correctOption}`
      });
    });

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Generate feedback based on score
    let feedback = '';
    if (score >= 90) {
      feedback = 'Excellent! Outstanding performance!';
    } else if (score >= 80) {
      feedback = 'Great job! Very good performance!';
    } else if (score >= 70) {
      feedback = 'Good work! You did well!';
    } else if (score >= 60) {
      feedback = 'Not bad! Keep practicing!';
    } else {
      feedback = 'Keep studying! Practice makes perfect!';
    }

    res.json({
      success: true,
      data: {
        score,
        correctAnswers,
        totalQuestions,
        feedback,
        detailedResults
      }
    });

  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Utility function to shuffle array
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

module.exports = {
  getQuestions,
  submitQuiz
};
