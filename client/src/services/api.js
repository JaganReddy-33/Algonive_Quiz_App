import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`Response received: ${response.status} ${response.statusText}`);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

/**
 * Fetch questions from the backend API
 * @param {string} category - The category of questions (Web Dev, Math, GK)
 * @param {string} difficulty - The difficulty level (Easy, Medium, Hard)
 * @returns {Promise<Object>} - API response with questions data
 */
export const fetchQuestions = async (category, difficulty) => {
  try {
    const response = await api.get('/questions', {
      params: { category, difficulty }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw new Error(
      error.response?.data?.message || 
      'Failed to fetch questions. Please try again.'
    );
  }
};

/**
 * Submit quiz answers to the backend API
 * @param {Array} answers - Array of answer objects with questionId and selectedOption
 * @returns {Promise<Object>} - API response with score and results
 */
export const submitQuiz = async (answers) => {
  try {
    const response = await api.post('/submit', { answers });
    return response.data;
  } catch (error) {
    console.error('Error submitting quiz:', error);
    throw new Error(
      error.response?.data?.message || 
      'Failed to submit quiz. Please try again.'
    );
  }
};

/**
 * Check if the API server is running
 * @returns {Promise<Object>} - Health check response
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw new Error('API server is not responding');
  }
};

export default api;
