// routes/topic.js
import express from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  uploadTopics,
  getAllTopics,
  deleteTopic,
} from '../controllers/topicController.js'

const router = express.Router()

router.post('/upload', authenticate, uploadTopics)
router.get('/', authenticate, getAllTopics)
router.delete('/:id', authenticate, deleteTopic)

export default router
