const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  options: {
    type: [String],
    required: [true, 'Options are required'],
    validate: {
      validator: function(options) {
        return options.length >= 2;
      },
      message: 'At least 2 options are required'
    }
  },
  correctOption: {
    type: String,
    required: [true, 'Correct option is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Web Dev', 'Math', 'GK'],
    trim: true
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty is required'],
    enum: ['Easy', 'Medium', 'Hard'],
    trim: true
  }
}, {
  timestamps: true
});

// Index for efficient querying by category and difficulty
questionSchema.index({ category: 1, difficulty: 1 });

module.exports = mongoose.model('Question', questionSchema);
