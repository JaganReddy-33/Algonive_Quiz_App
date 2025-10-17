# 🧩 MERN Stack Quiz App

A fully functional quiz application built with the MERN stack (MongoDB, Express.js, React, Node.js). Features randomized questions, multiple categories and difficulty levels, real-time progress tracking, and detailed results with feedback.

## ✨ Features

- **Multiple Categories**: Web Development, Math, and General Knowledge
- **Difficulty Levels**: Easy, Medium, and Hard
- **Randomized Content**: Questions and options are shuffled for each quiz attempt
- **Real-time Progress**: Visual progress bar and question counter
- **Detailed Results**: Score calculation with question-by-question feedback
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations

## 🏗️ Project Structure

```
Quiz_App/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── QuizStart.jsx
│   │   │   ├── QuizQuestion.jsx
│   │   │   ├── OptionButton.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   └── QuizResult.jsx
│   │   ├── context/        # State management
│   │   │   └── QuizContext.jsx
│   │   ├── services/       # API communication
│   │   │   └── api.js
│   │   ├── utils/          # Utility functions
│   │   │   └── shuffle.js
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── styles.css      # Global styles
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/        # Route handlers
│   │   └── quizController.js
│   ├── models/            # Database models
│   │   └── Question.js
│   ├── routes/            # API routes
│   │   └── quizRoutes.js
│   ├── config/            # Configuration
│   │   └── db.js
│   ├── server.js          # Server entry point
│   ├── seed.js            # Database seeding
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Quiz_App
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up MongoDB**
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Start MongoDB service
   - No additional configuration needed

   **Option B: MongoDB Atlas**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get your connection string
   - Update `server/.env` with your MongoDB URI:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/quizapp
     ```

5. **Seed the Database**
   ```bash
   cd server
   npm run seed
   ```
   This will populate the database with 45 sample questions (5 per category/difficulty combination).

6. **Start the Backend Server**
   ```bash
   cd server
   npm start
   ```
   Server will run on `http://localhost:5000`

7. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

8. **Open the Application**
   Navigate to `http://localhost:5173` in your browser.

## 📊 Database Schema

### Question Model
```javascript
{
  questionText: String,      // The question text
  options: [String],         // Array of answer options
  correctOption: String,     // The correct answer
  category: String,          // 'Web Dev', 'Math', or 'GK'
  difficulty: String,        // 'Easy', 'Medium', or 'Hard'
  createdAt: Date,          // Auto-generated timestamp
  updatedAt: Date           // Auto-generated timestamp
}
```

## 🔌 API Endpoints

### GET `/api/questions`
Fetch questions by category and difficulty.

**Query Parameters:**
- `category` (required): 'Web Dev', 'Math', or 'GK'
- `difficulty` (required): 'Easy', 'Medium', or 'Hard'

**Response:**
```json
{
  "success": true,
  "data": {
    "questions": [...],
    "totalQuestions": 5
  }
}
```

### POST `/api/submit`
Submit quiz answers and get results.

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": "question_id",
      "selectedOption": "selected_answer"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 80,
    "correctAnswers": 4,
    "totalQuestions": 5,
    "feedback": "Great job! Very good performance!",
    "detailedResults": [...]
  }
}
```

### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "success": true,
  "message": "Quiz App API is running!",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🎯 How It Works

### Quiz Flow
1. **Start Screen**: User selects category and difficulty
2. **Question Loading**: Backend fetches and randomizes questions
3. **Quiz Taking**: User answers questions one by one with real-time progress
4. **Submission**: Answers are sent to backend for scoring
5. **Results**: Detailed feedback with correct/incorrect answers

### Randomization
- **Questions**: Shuffled using Fisher-Yates algorithm
- **Options**: Each question's options are randomized
- **Fresh Experience**: Every quiz attempt is unique

### Scoring System
- **Percentage**: (Correct Answers / Total Questions) × 100
- **Feedback**: Dynamic messages based on performance
- **Detailed Review**: Question-by-question analysis

## 🛠️ Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd client
npm run dev  # Vite development server with hot reload
```

### Database Management
```bash
# Seed database
cd server
npm run seed

# Clear database (if needed)
# Connect to MongoDB and run: db.questions.deleteMany({})
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Customization

### Adding New Questions
1. Edit `server/seed.js`
2. Add questions to the `sampleQuestions` array
3. Run `npm run seed` to update the database

### Styling
- Global styles: `client/src/styles.css`
- Component-specific styles are included in the CSS file
- Uses CSS custom properties for easy theming

### Categories and Difficulties
- Categories: Edit the `categories` array in `QuizStart.jsx`
- Difficulties: Edit the `difficulties` array in `QuizStart.jsx`
- Backend validation: Update the enum values in `Question.js`

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally
   - Check connection string in `.env` file
   - Verify network connectivity for Atlas

2. **CORS Errors**
   - Backend CORS is configured for `localhost:5173`
   - Update CORS settings in `server.js` if using different ports

3. **API Connection Issues**
   - Verify backend is running on port 5000
   - Check `client/src/services/api.js` base URL
   - Ensure no firewall blocking the connection

4. **Database Empty**
   - Run `npm run seed` in the server directory
   - Check MongoDB connection
   - Verify database name in connection string

### Debug Mode
Set `NODE_ENV=development` in server `.env` for detailed error messages.

## 📈 Performance Features

- **Efficient Queries**: Indexed database queries
- **Optimized Rendering**: React context for state management
- **Lazy Loading**: Components load as needed
- **Caching**: Axios interceptors for request/response handling

## 🔒 Security Considerations

- Input validation on both frontend and backend
- CORS configuration for API access
- Error handling without exposing sensitive information
- MongoDB injection protection through Mongoose

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or cloud MongoDB
2. Update environment variables
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or GitHub Pages
3. Update API base URL in production

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review the API documentation
- Open an issue in the repository

---

**Built with ❤️ using the MERN stack**
