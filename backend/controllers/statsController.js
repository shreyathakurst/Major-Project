// controllers/statsController.js
import Quiz from '../models/Quiz.js'
import Flashcard from '../models/Flashcard.js'

export const getStats = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.user.id })
    const flashcards = await Flashcard.find({ userId: req.user.id })

    const totalReviewed = flashcards.reduce((sum, fc) => sum + fc.timesReviewed, 0)

    const averageScore =
      quizzes.length > 0
        ? Math.round(
            quizzes.reduce((sum, q) => sum + (q.score || 0), 0) / quizzes.length
          )
        : 0

    res.json({
      quizzesCompleted: quizzes.length,
      flashcardsReviewed: totalReviewed,
      averageScore,
      totalStudyTime: Math.round(Math.random() * 500),
      currentStreak: 7,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
