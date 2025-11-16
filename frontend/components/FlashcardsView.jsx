import { useState, useEffect } from 'react'
import { MOCK_FLASHCARDS } from '../constants/topics'
import '../styles/flashcards.css'

export default function FlashcardsView({ selectedTopic }) {
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [studied, setStudied] = useState(new Set())
  const [difficulty, setDifficulty] = useState('all')
  const [cards, setCards] = useState([])

  useEffect(() => {
    let filtered = selectedTopic
      ? MOCK_FLASHCARDS.filter(card => card.topicId === selectedTopic.id)
      : MOCK_FLASHCARDS

    if (difficulty !== 'all') {
      filtered = filtered.filter(card => card.difficulty === difficulty)
    }

    setCards(filtered)
    setCurrent(0)
    setFlipped(false)
  }, [selectedTopic, difficulty])

  if (cards.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🃏</div>
        <h3>No Flashcards Available</h3>
        <p>No flashcards found for this selection</p>
      </div>
    )
  }

  const card = cards[current]
  const progress = ((current + 1) / cards.length) * 100

  const nextCard = () => {
    if (current < cards.length - 1) {
      setCurrent(current + 1)
      setFlipped(false)
    }
  }

  const prevCard = () => {
    if (current > 0) {
      setCurrent(current - 1)
      setFlipped(false)
    }
  }

  const markAsStudied = () => {
    const newStudied = new Set(studied)
    newStudied.add(card.id)
    setStudied(newStudied)
  }

  const handleCardClick = () => {
    setFlipped(!flipped)
  }

  return (
    <div className="flashcards-container">
      <div className="flashcards-header">
        <h2>Study Flashcards</h2>
        <div className="filter-controls">
          <label>Difficulty: </label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="flashcard-stats">
        <span className="stat">{current + 1} / {cards.length}</span>
        <div className="progress-bar-small">
          <div className="progress-fill-small" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="stat">{studied.size} studied</span>
      </div>

      <div className="flashcard-wrapper">
        <div
          className={`flashcard ${flipped ? 'flipped' : ''}`}
          onClick={handleCardClick}
        >
          <div className="flashcard-inner">
            <div className="flashcard-front">
              <p className="card-label">Question</p>
              <p className="card-text">{card.question}</p>
              <p className="card-hint">Click to reveal answer</p>
            </div>
            <div className="flashcard-back">
              <p className="card-label">Answer</p>
              <p className="card-text">{card.answer}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flashcard-difficulty">
        <span className={`difficulty-badge ${card.difficulty}`}>
          {card.difficulty.toUpperCase()}
        </span>
      </div>

      <div className="flashcard-controls">
        <button
          className="control-btn"
          onClick={prevCard}
          disabled={current === 0}
        >
          ← Previous
        </button>
        <button
          className="control-btn study-btn"
          onClick={markAsStudied}
          title={studied.has(card.id) ? 'Already marked' : 'Mark as studied'}
        >
          {studied.has(card.id) ? '✓ Studied' : 'Mark Studied'}
        </button>
        <button className="control-btn flip-btn" onClick={handleCardClick}>
          🔄 Flip
        </button>
        <button
          className="control-btn"
          onClick={nextCard}
          disabled={current === cards.length - 1}
        >
          Next →
        </button>
      </div>

      <div className="keyboard-hint">
        <span>💡 Tip: Click the card or press SPACE to flip</span>
      </div>
    </div>
  )
}
