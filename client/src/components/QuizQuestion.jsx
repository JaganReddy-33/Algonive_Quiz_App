import React, { useState, useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';
import { submitQuiz } from '../services/api';
import OptionButton from './OptionButton';
import ProgressBar from './ProgressBar';

const QuizQuestion = () => {
  const {
    currentQuestion,
    currentQuestionIndex,
    questions,
    selectedAnswers,
    progress,
    selectAnswer,
    nextQuestion,
    completeQuiz,
    setResults,
    setLoading,
    setError,
    isLastQuestion
  } = useQuiz();

  const [selectedOption, setSelectedOption] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get the current answer if it exists
  const currentAnswer = selectedAnswers[currentQuestionIndex];

  useEffect(() => {
    // Reset state when question changes
    setSelectedOption(currentAnswer?.selectedOption || '');
    setShowFeedback(false);
  }, [currentQuestionIndex, currentAnswer]);

  const handleOptionSelect = (option) => {
    if (showFeedback) return; // Prevent selection after feedback is shown
    
    setSelectedOption(option);
    selectAnswer(option);
  };

  const handleNext = async () => {
    if (!selectedOption) {
      setError('Please select an answer before proceeding');
      return;
    }

    if (isLastQuestion) {
      // Submit the quiz
      try {
        setIsSubmitting(true);
        setLoading(true);
        
        // Prepare answers for submission
        const answers = selectedAnswers.map((answer, index) => ({
          questionId: questions[index]._id,
          selectedOption: answer.selectedOption
        }));

        // Add current answer if not already in selectedAnswers
        if (!currentAnswer) {
          answers.push({
            questionId: currentQuestion._id,
            selectedOption: selectedOption
          });
        }

        const response = await submitQuiz(answers);
        
        if (response.success) {
          setResults(response.data);
          completeQuiz();
        } else {
          setError('Failed to submit quiz. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting quiz:', error);
        setError(error.message || 'Failed to submit quiz. Please try again.');
      } finally {
        setLoading(false);
        setIsSubmitting(false);
      }
    } else {
      // Move to next question
      nextQuestion();
    }
  };

  if (!currentQuestion) {
    return (
      <div className="quiz-question">
        <div className="error-message">
          <h2>No question available</h2>
          <p>Please try starting the quiz again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-question">
      <ProgressBar 
        progress={progress}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={questions.length}
      />

      <div className="question-container">
        <div className="question-header">
          <h2 className="question-text">{currentQuestion.questionText}</h2>
          <div className="question-meta">
            <span className="question-category">{currentQuestion.category}</span>
            <span className="question-difficulty">{currentQuestion.difficulty}</span>
          </div>
        </div>

        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              isSelected={selectedOption === option}
              onClick={() => handleOptionSelect(option)}
            />
          ))}
        </div>

        <div className="question-actions">
          <button
            onClick={handleNext}
            disabled={!selectedOption || isSubmitting}
            className="next-btn"
          >
            {isSubmitting 
              ? 'Submitting...' 
              : isLastQuestion 
                ? 'Submit Quiz' 
                : 'Next Question'
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizQuestion;
