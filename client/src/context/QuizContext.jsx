import React, { createContext, useContext, useReducer } from 'react';

// Initial state for the quiz
const initialState = {
  // Quiz configuration
  category: '',
  difficulty: '',
  
  // Quiz data
  questions: [],
  currentQuestionIndex: 0,
  selectedAnswers: [],
  
  // Quiz state
  isQuizStarted: false,
  isQuizCompleted: false,
  isLoading: false,
  error: null,
  
  // Results
  score: 0,
  totalQuestions: 0,
  correctAnswers: 0,
  feedback: '',
  detailedResults: []
};

// Action types
const QUIZ_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_QUIZ_CONFIG: 'SET_QUIZ_CONFIG',
  SET_QUESTIONS: 'SET_QUESTIONS',
  START_QUIZ: 'START_QUIZ',
  SELECT_ANSWER: 'SELECT_ANSWER',
  NEXT_QUESTION: 'NEXT_QUESTION',
  COMPLETE_QUIZ: 'COMPLETE_QUIZ',
  SET_RESULTS: 'SET_RESULTS',
  RESET_QUIZ: 'RESET_QUIZ'
};

// Reducer function to handle state updates
const quizReducer = (state, action) => {
  switch (action.type) {
    case QUIZ_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
        error: null
      };

    case QUIZ_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };

    case QUIZ_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case QUIZ_ACTIONS.SET_QUIZ_CONFIG:
      return {
        ...state,
        category: action.payload.category,
        difficulty: action.payload.difficulty
      };

    case QUIZ_ACTIONS.SET_QUESTIONS:
      return {
        ...state,
        questions: action.payload,
        totalQuestions: action.payload.length,
        currentQuestionIndex: 0,
        selectedAnswers: []
      };

    case QUIZ_ACTIONS.START_QUIZ:
      return {
        ...state,
        isQuizStarted: true,
        isQuizCompleted: false,
        currentQuestionIndex: 0,
        selectedAnswers: []
      };

    case QUIZ_ACTIONS.SELECT_ANSWER:
      const newSelectedAnswers = [...state.selectedAnswers];
      newSelectedAnswers[state.currentQuestionIndex] = {
        questionId: state.questions[state.currentQuestionIndex]._id,
        selectedOption: action.payload
      };
      
      return {
        ...state,
        selectedAnswers: newSelectedAnswers
      };

    case QUIZ_ACTIONS.NEXT_QUESTION:
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1
      };

    case QUIZ_ACTIONS.COMPLETE_QUIZ:
      return {
        ...state,
        isQuizCompleted: true
      };

    case QUIZ_ACTIONS.SET_RESULTS:
      return {
        ...state,
        score: action.payload.score,
        correctAnswers: action.payload.correctAnswers,
        feedback: action.payload.feedback,
        detailedResults: action.payload.detailedResults,
        isQuizCompleted: true
      };

    case QUIZ_ACTIONS.RESET_QUIZ:
      return {
        ...initialState
      };

    default:
      return state;
  }
};

// Create context
const QuizContext = createContext();

// Custom hook to use the quiz context
export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

// Provider component
export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Action creators
  const actions = {
    setLoading: (loading) => dispatch({ type: QUIZ_ACTIONS.SET_LOADING, payload: loading }),
    
    setError: (error) => dispatch({ type: QUIZ_ACTIONS.SET_ERROR, payload: error }),
    
    clearError: () => dispatch({ type: QUIZ_ACTIONS.CLEAR_ERROR }),
    
    setQuizConfig: (category, difficulty) => 
      dispatch({ 
        type: QUIZ_ACTIONS.SET_QUIZ_CONFIG, 
        payload: { category, difficulty } 
      }),
    
    setQuestions: (questions) => 
      dispatch({ type: QUIZ_ACTIONS.SET_QUESTIONS, payload: questions }),
    
    startQuiz: () => dispatch({ type: QUIZ_ACTIONS.START_QUIZ }),
    
    selectAnswer: (answer) => 
      dispatch({ type: QUIZ_ACTIONS.SELECT_ANSWER, payload: answer }),
    
    nextQuestion: () => dispatch({ type: QUIZ_ACTIONS.NEXT_QUESTION }),
    
    completeQuiz: () => dispatch({ type: QUIZ_ACTIONS.COMPLETE_QUIZ }),
    
    setResults: (results) => 
      dispatch({ type: QUIZ_ACTIONS.SET_RESULTS, payload: results }),
    
    resetQuiz: () => dispatch({ type: QUIZ_ACTIONS.RESET_QUIZ })
  };

  // Computed values
  const currentQuestion = state.questions[state.currentQuestionIndex];
  const isLastQuestion = state.currentQuestionIndex === state.questions.length - 1;
  const progress = state.questions.length > 0 
    ? ((state.currentQuestionIndex + 1) / state.questions.length) * 100 
    : 0;

  const value = {
    ...state,
    ...actions,
    currentQuestion,
    isLastQuestion,
    progress
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};
