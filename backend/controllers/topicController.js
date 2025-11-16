// controllers/topicController.js
import Topic from '../models/Topic.js'

export const uploadTopics = async (req, res) => {
  try {
    const { topics } = req.body

    if (!topics || !Array.isArray(topics)) {
      return res.status(400).json({ error: 'Invalid topics format' })
    }

    const savedTopics = await Promise.all(
      topics.map(topic =>
        Topic.create({
          userId: req.user.id,
          name: topic.name,
          description: topic.description,
          subtopics: topic.subtopics || [],
        })
      )
    )

    res.status(201).json(savedTopics)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getAllTopics = async (req, res) => {
  try {
    const topics = await Topic.find({ userId: req.user.id })
    res.json(topics)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteTopic = async (req, res) => {
  try {
    await Topic.findByIdAndDelete(req.params.id)
    res.json({ message: 'Topic deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
