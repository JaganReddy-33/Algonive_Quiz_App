import React from 'react';
import { useQuiz } from '../context/QuizContext';

const QuizResult = () => {
  const {
    score,
    correctAnswers,
    totalQuestions,
    feedback,
    detailedResults,
    category,
    difficulty,
    resetQuiz
  } = useQuiz();

  const getScoreColor = (score) => {
    if (score >= 90) return 'excellent';
    if (score >= 80) return 'great';
    if (score >= 70) return 'good';
    if (score >= 60) return 'fair';
    return 'poor';
  };

  const getScoreEmoji = (score) => {
    if (score >= 90) return '🎉';
    if (score >= 80) return '👏';
    if (score >= 70) return '👍';
    if (score >= 60) return '😊';
    return '💪';
  };

  const handleRetakeQuiz = () => {
    resetQuiz();
  };

  return (
    <div className="quiz-result">
      <div className="result-container">
        <div className="result-header">
          <h1 className="result-title">Quiz Complete!</h1>
          <div className={`score-display ${getScoreColor(score)}`}>
            <div className="score-emoji">{getScoreEmoji(score)}</div>
            <div className="score-value">{score}%</div>
            <div className="score-feedback">{feedback}</div>
          </div>
        </div>

        <div className="result-stats">
          <div className="stat-item">
            <div className="stat-label">Correct Answers</div>
            <div className="stat-value">{correctAnswers}/{totalQuestions}</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Category</div>
            <div className="stat-value">{category}</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Difficulty</div>
            <div className="stat-value">{difficulty}</div>
          </div>
        </div>

        {detailedResults && detailedResults.length > 0 && (
          <div className="detailed-results">
            <h3>Question Review</h3>
            <div className="results-list">
              {detailedResults.map((result, index) => (
                <div 
                  key={result.questionId || index} 
                  className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}
                >
                  <div className="result-question">
                    <strong>Q{index + 1}:</strong> {result.questionText}
                  </div>
                  <div className="result-answers">
                    <div className="user-answer">
                      <span className="answer-label">Your answer:</span>
                      <span className={`answer-value ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                        {result.userAnswer}
                      </span>
                    </div>
                    {!result.isCorrect && (
                      <div className="correct-answer">
                        <span className="answer-label">Correct answer:</span>
                        <span className="answer-value correct">
                          {result.correctAnswer}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="result-explanation">
                    {result.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="result-actions">
          <button 
            onClick={handleRetakeQuiz}
            className="retake-btn"
          >
            Take Another Quiz
          </button>
        </div>

        <div className="result-footer">
          <p>Thanks for taking the quiz! 🎯</p>
          <p>Questions and options are randomized each time for a fresh experience.</p>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;
