// routes/flashcard.js
import express from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  getFlashcardsByTopic,
  createFlashcard,
  updateFlashcardReview,
} from '../controllers/flashcardController.js'

const router = express.Router()

router.get('/:topicId', authenticate, getFlashcardsByTopic)
router.post('/', authenticate, createFlashcard)
router.put('/:id', authenticate, updateFlashcardReview)

export default router
