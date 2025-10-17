import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { fetchQuestions } from '../services/api';
import { shuffleArray, shuffleOptions } from '../utils/shuffle';

const QuizStart = () => {
  const { 
    setLoading, 
    setError, 
    clearError, 
    setQuizConfig, 
    setQuestions, 
    startQuiz,
    isLoading 
  } = useQuiz();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  const categories = ['Web Dev', 'Math', 'GK'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleStartQuiz = async () => {
    if (!selectedCategory || !selectedDifficulty) {
      setError('Please select both category and difficulty');
      return;
    }

    try {
      clearError();
      setLoading(true);
      
      // Set quiz configuration
      setQuizConfig(selectedCategory, selectedDifficulty);
      
      // Fetch questions from API
      const response = await fetchQuestions(selectedCategory, selectedDifficulty);
      
      if (response.success && response.data.questions) {
        // Shuffle questions and options for randomization
        const shuffledQuestions = response.data.questions.map(question => ({
          ...question,
          options: shuffleOptions(question.options)
        }));
        
        setQuestions(shuffledQuestions);
        startQuiz();
      } else {
        setError('Failed to load questions. Please try again.');
      }
    } catch (error) {
      console.error('Error starting quiz:', error);
      setError(error.message || 'Failed to start quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quiz-start">
      <div className="quiz-start-container">
        <h1 className="quiz-title">🧩 Quiz App</h1>
        <p className="quiz-subtitle">Test your knowledge with our interactive quiz!</p>
        
        <div className="quiz-config">
          <div className="config-section">
            <label htmlFor="category" className="config-label">
              Choose Category:
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="config-select"
            >
              <option value="">Select a category</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="config-section">
            <label htmlFor="difficulty" className="config-label">
              Choose Difficulty:
            </label>
            <select
              id="difficulty"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="config-select"
            >
              <option value="">Select difficulty</option>
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleStartQuiz}
          disabled={isLoading || !selectedCategory || !selectedDifficulty}
          className="start-quiz-btn"
        >
          {isLoading ? 'Loading...' : 'Start Quiz'}
        </button>

        <div className="quiz-info">
          <h3>How it works:</h3>
          <ul>
            <li>Select your preferred category and difficulty</li>
            <li>Answer questions one by one</li>
            <li>Questions and options are randomized each time</li>
            <li>Get instant feedback and detailed results</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default QuizStart;
