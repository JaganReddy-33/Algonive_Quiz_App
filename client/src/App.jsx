import React from 'react';
import { QuizProvider, useQuiz } from './context/QuizContext';
import QuizStart from './components/QuizStart';
import QuizQuestion from './components/QuizQuestion';
import QuizResult from './components/QuizResult';
import './styles.css';

// Main Quiz App Component
const QuizApp = () => {
  const { isQuizStarted, isQuizCompleted, error, clearError } = useQuiz();

  return (
    <div className="app">
      <div className="app-container">
        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <span className="error-message">{error}</span>
            <button 
              onClick={clearError}
              className="error-close"
              aria-label="Close error"
            >
              ×
            </button>
          </div>
        )}

        {/* Main Quiz Flow */}
        <main className="quiz-main">
          {!isQuizStarted && <QuizStart />}
          {isQuizStarted && !isQuizCompleted && <QuizQuestion />}
          {isQuizCompleted && <QuizResult />}
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <p>&copy;2025 Made with ❤️ by Mr. JMR.</p>
        </footer>
      </div>
    </div>
  );
};

// App with Context Provider
const App = () => {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  );
};

export default App;
