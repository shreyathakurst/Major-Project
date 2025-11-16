import mongoose from 'mongoose'

const quizSchema = new mongoose.Schema({
  topicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  questions: [{
    question: String,
    options: [String],
    correct: Number,
  }],
  score: Number,
  totalQuestions: Number,
  completedAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model('Quiz', quizSchema)
