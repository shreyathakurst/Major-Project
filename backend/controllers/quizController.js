// controllers/quizController.js
import Quiz from '../models/Quiz.js'

export const getQuizByTopic = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({
      topicId: req.params.topicId,
      userId: req.user.id,
    })

    res.json(quiz || { message: 'No quiz found' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body

    const quiz = await Quiz.create({
      topicId: req.params.topicId,
      userId: req.user.id,
      answers,
      score: 0,
    })

    res.status(201).json(quiz)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
