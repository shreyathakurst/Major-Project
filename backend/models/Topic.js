import mongoose from 'mongoose'

const topicSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: String,
  subtopics: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model('Topic', topicSchema)
