/**
 * Utility function to shuffle an array using Fisher-Yates algorithm
 * This ensures both questions and options are randomized for each quiz attempt
 * @param {Array} array - The array to shuffle
 * @returns {Array} - A new shuffled array
 */
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Shuffle options for each question to randomize their order
 * @param {Array} options - Array of option strings
 * @returns {Array} - Shuffled array of options
 */
export const shuffleOptions = (options) => {
  return shuffleArray(options);
};
