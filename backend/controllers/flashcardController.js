// controllers/flashcardController.js
import Flashcard from '../models/Flashcard.js'

export const getFlashcardsByTopic = async (req, res) => {
  try {
    const flashcards = await Flashcard.find({
      topicId: req.params.topicId,
      userId: req.user.id,
    })

    res.json(flashcards)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createFlashcard = async (req, res) => {
  try {
    const { topicId, question, answer, difficulty } = req.body

    const flashcard = await Flashcard.create({
      topicId,
      userId: req.user.id,
      question,
      answer,
      difficulty: difficulty || 'medium',
    })

    res.status(201).json(flashcard)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateFlashcardReview = async (req, res) => {
  try {
    const { timesReviewed } = req.body

    const flashcard = await Flashcard.findByIdAndUpdate(
      req.params.id,
      { timesReviewed },
      { new: true }
    )

    res.json(flashcard)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
