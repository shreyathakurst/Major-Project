// routes/quiz.js
import express from 'express'
import { authenticate } from '../middleware/auth.js'
import { getQuizByTopic, submitQuiz } from '../controllers/quizController.js'

const router = express.Router()

router.get('/:topicId', authenticate, getQuizByTopic)
router.post('/:topicId/submit', authenticate, submitQuiz)

export default router
