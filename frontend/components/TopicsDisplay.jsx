import { useState } from 'react'
import '../styles/topics.css'

export default function TopicsDisplay({ topics, onSelectTopic, onDeleteTopic }) {
  const [hoveredId, setHoveredId] = useState(null)

  if (topics.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3>No Topics Yet</h3>
        <p>Upload a syllabus to extract topics and get started with learning</p>
      </div>
    )
  }

  return (
    <div className="topics-container">
      <h2>Your Topics</h2>
      <div className="topics-grid">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="topic-card"
            onMouseEnter={() => setHoveredId(topic.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="topic-header">
              <div className="topic-icon">📖</div>
              <button
                className="delete-btn"
                onClick={() => onDeleteTopic(topic.id)}
                title="Delete topic"
              >
                ✕
              </button>
            </div>
            <h3>{topic.name}</h3>
            <p>{topic.description}</p>
            
            {topic.subtopics && (
              <div className="subtopics">
                {topic.subtopics.slice(0, 2).map((sub, idx) => (
                  <span key={idx} className="subtopic-tag">{sub}</span>
                ))}
              </div>
            )}

            <div className="topic-actions">
              <button
                className="action-btn primary"
                onClick={() => onSelectTopic(topic.id)}
              >
                Study Cards
              </button>
              <button className="action-btn secondary">
                Quiz
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
