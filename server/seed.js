const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

// Sample questions data
const sampleQuestions = [
  // Web Dev - Easy
  {
    questionText: "What does HTML stand for?",
    options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
    correctOption: "HyperText Markup Language",
    category: "Web Dev",
    difficulty: "Easy"
  },
  {
    questionText: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correctOption: "<a>",
    category: "Web Dev",
    difficulty: "Easy"
  },
  {
    questionText: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
    correctOption: "Cascading Style Sheets",
    category: "Web Dev",
    difficulty: "Easy"
  },
  {
    questionText: "Which property is used to change the text color in CSS?",
    options: ["text-color", "color", "font-color", "text-style"],
    correctOption: "color",
    category: "Web Dev",
    difficulty: "Easy"
  },
  {
    questionText: "What is the correct way to include an external CSS file?",
    options: ["<style src='style.css'>", "<link rel='stylesheet' href='style.css'>", "<css src='style.css'>", "<import src='style.css'>"],
    correctOption: "<link rel='stylesheet' href='style.css'>",
    category: "Web Dev",
    difficulty: "Easy"
  },

  // Web Dev - Medium
  {
    questionText: "What is the purpose of the 'use strict' directive in JavaScript?",
    options: ["To enable strict mode", "To disable strict mode", "To import strict functions", "To define strict variables"],
    correctOption: "To enable strict mode",
    category: "Web Dev",
    difficulty: "Medium"
  },
  {
    questionText: "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["push()", "append()", "add()", "insert()"],
    correctOption: "push()",
    category: "Web Dev",
    difficulty: "Medium"
  },
  {
    questionText: "What is the difference between '==' and '===' in JavaScript?",
    options: ["No difference", "== checks value and type, === checks only value", "=== checks value and type, == checks only value", "Both check value and type"],
    correctOption: "=== checks value and type, == checks only value",
    category: "Web Dev",
    difficulty: "Medium"
  },
  {
    questionText: "Which CSS property is used to create rounded corners?",
    options: ["border-radius", "corner-radius", "round-corners", "border-round"],
    correctOption: "border-radius",
    category: "Web Dev",
    difficulty: "Medium"
  },
  {
    questionText: "What is the purpose of the 'async' keyword in JavaScript?",
    options: ["To make a function synchronous", "To make a function asynchronous", "To create an array", "To define a class"],
    correctOption: "To make a function asynchronous",
    category: "Web Dev",
    difficulty: "Medium"
  },

  // Web Dev - Hard
  {
    questionText: "What is the time complexity of accessing an element in a JavaScript Map?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    correctOption: "O(1)",
    category: "Web Dev",
    difficulty: "Hard"
  },
  {
    questionText: "Which React hook is used to perform side effects in functional components?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctOption: "useEffect",
    category: "Web Dev",
    difficulty: "Hard"
  },
  {
    questionText: "What is the purpose of the 'useMemo' hook in React?",
    options: ["To manage state", "To perform side effects", "To memoize expensive calculations", "To handle events"],
    correctOption: "To memoize expensive calculations",
    category: "Web Dev",
    difficulty: "Hard"
  },
  {
    questionText: "Which CSS property is used to create a 3D transformation?",
    options: ["transform-3d", "perspective", "transform-style", "All of the above"],
    correctOption: "All of the above",
    category: "Web Dev",
    difficulty: "Hard"
  },
  {
    questionText: "What is the difference between 'let' and 'const' in JavaScript?",
    options: ["No difference", "let is block-scoped, const is function-scoped", "const cannot be reassigned, let can be", "let is hoisted, const is not"],
    correctOption: "const cannot be reassigned, let can be",
    category: "Web Dev",
    difficulty: "Hard"
  },

  // Math - Easy
  {
    questionText: "What is 15 + 27?",
    options: ["40", "42", "41", "43"],
    correctOption: "42",
    category: "Math",
    difficulty: "Easy"
  },
  {
    questionText: "What is 8 × 7?",
    options: ["54", "56", "58", "60"],
    correctOption: "56",
    category: "Math",
    difficulty: "Easy"
  },
  {
    questionText: "What is 144 ÷ 12?",
    options: ["10", "11", "12", "13"],
    correctOption: "12",
    category: "Math",
    difficulty: "Easy"
  },
  {
    questionText: "What is the square root of 64?",
    options: ["6", "7", "8", "9"],
    correctOption: "8",
    category: "Math",
    difficulty: "Easy"
  },
  {
    questionText: "What is 3² + 4²?",
    options: ["23", "24", "25", "26"],
    correctOption: "25",
    category: "Math",
    difficulty: "Easy"
  },

  // Math - Medium
  {
    questionText: "What is the value of x in the equation 2x + 5 = 15?",
    options: ["3", "4", "5", "6"],
    correctOption: "5",
    category: "Math",
    difficulty: "Medium"
  },
  {
    questionText: "What is the area of a circle with radius 7? (π ≈ 3.14)",
    options: ["147.86", "153.86", "154.86", "155.86"],
    correctOption: "153.86",
    category: "Math",
    difficulty: "Medium"
  },
  {
    questionText: "What is the slope of the line passing through points (2,3) and (4,7)?",
    options: ["1", "2", "3", "4"],
    correctOption: "2",
    category: "Math",
    difficulty: "Medium"
  },
  {
    questionText: "What is the derivative of x³?",
    options: ["3x²", "3x", "x²", "2x²"],
    correctOption: "3x²",
    category: "Math",
    difficulty: "Medium"
  },
  {
    questionText: "What is the value of log₁₀(100)?",
    options: ["1", "2", "10", "100"],
    correctOption: "2",
    category: "Math",
    difficulty: "Medium"
  },

  // Math - Hard
  {
    questionText: "What is the integral of 2x dx?",
    options: ["x² + C", "2x² + C", "x + C", "2x + C"],
    correctOption: "x² + C",
    category: "Math",
    difficulty: "Hard"
  },
  {
    questionText: "What is the limit of (x² - 4)/(x - 2) as x approaches 2?",
    options: ["0", "2", "4", "undefined"],
    correctOption: "4",
    category: "Math",
    difficulty: "Hard"
  },
  {
    questionText: "What is the determinant of the matrix [[3, 2], [1, 4]]?",
    options: ["10", "12", "14", "16"],
    correctOption: "10",
    category: "Math",
    difficulty: "Hard"
  },
  {
    questionText: "What is the sum of the infinite series 1 + 1/2 + 1/4 + 1/8 + ...?",
    options: ["1", "2", "∞", "1.5"],
    correctOption: "2",
    category: "Math",
    difficulty: "Hard"
  },
  {
    questionText: "What is the value of e^0?",
    options: ["0", "1", "e", "undefined"],
    correctOption: "1",
    category: "Math",
    difficulty: "Hard"
  },

  // GK - Easy
  {
    questionText: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctOption: "Paris",
    category: "GK",
    difficulty: "Easy"
  },
  {
    questionText: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctOption: "Mars",
    category: "GK",
    difficulty: "Easy"
  },
  {
    questionText: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctOption: "Leonardo da Vinci",
    category: "GK",
    difficulty: "Easy"
  },
  {
    questionText: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correctOption: "Pacific",
    category: "GK",
    difficulty: "Easy"
  },
  {
    questionText: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Korea", "Thailand"],
    correctOption: "Japan",
    category: "GK",
    difficulty: "Easy"
  },

  // GK - Medium
  {
    questionText: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctOption: "Au",
    category: "GK",
    difficulty: "Medium"
  },
  {
    questionText: "Which war ended in 1945?",
    options: ["World War I", "World War II", "Korean War", "Vietnam War"],
    correctOption: "World War II",
    category: "GK",
    difficulty: "Medium"
  },
  {
    questionText: "What is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"],
    correctOption: "Vatican City",
    category: "GK",
    difficulty: "Medium"
  },
  {
    questionText: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
    correctOption: "Hydrogen",
    category: "GK",
    difficulty: "Medium"
  },
  {
    questionText: "What is the currency of Japan?",
    options: ["Won", "Yuan", "Yen", "Baht"],
    correctOption: "Yen",
    category: "GK",
    difficulty: "Medium"
  },

  // GK - Hard
  {
    questionText: "What is the speed of light in vacuum?",
    options: ["299,792,458 m/s", "300,000,000 m/s", "299,792,459 m/s", "299,792,457 m/s"],
    correctOption: "299,792,458 m/s",
    category: "GK",
    difficulty: "Hard"
  },
  {
    questionText: "Which treaty ended World War I?",
    options: ["Treaty of Versailles", "Treaty of Paris", "Treaty of London", "Treaty of Berlin"],
    correctOption: "Treaty of Versailles",
    category: "GK",
    difficulty: "Hard"
  },
  {
    questionText: "What is the molecular formula for glucose?",
    options: ["C₆H₁₂O₆", "C₆H₁₀O₅", "C₅H₁₀O₅", "C₆H₁₂O₅"],
    correctOption: "C₆H₁₂O₆",
    category: "GK",
    difficulty: "Hard"
  },
  {
    questionText: "Which country has the most natural lakes?",
    options: ["Russia", "Canada", "United States", "Finland"],
    correctOption: "Canada",
    category: "GK",
    difficulty: "Hard"
  },
  {
    questionText: "What is the name of the process by which plants convert sunlight into energy?",
    options: ["Respiration", "Photosynthesis", "Transpiration", "Fermentation"],
    correctOption: "Photosynthesis",
    category: "GK",
    difficulty: "Hard"
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quizapp', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert sample questions
    await Question.insertMany(sampleQuestions);
    console.log(`Inserted ${sampleQuestions.length} sample questions`);

    // Display summary
    const categories = ['Web Dev', 'Math', 'GK'];
    const difficulties = ['Easy', 'Medium', 'Hard'];
    
    for (const category of categories) {
      for (const difficulty of difficulties) {
        const count = await Question.countDocuments({ category, difficulty });
        console.log(`${category} - ${difficulty}: ${count} questions`);
      }
    }

    console.log('Database seeded successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
