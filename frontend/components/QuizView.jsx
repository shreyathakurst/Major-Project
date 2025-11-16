import { useState, useEffect } from 'react'
import { MOCK_QUIZ } from '../constants/topics'
import '../styles/quiz.css'

export default function QuizView({ selectedTopic }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [quizStarted, setQuizStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300)

  useEffect(() => {
    if (quizStarted && !showScore && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
    if (timeLeft === 0 && quizStarted && !showScore) {
      finishQuiz()
    }
  }, [timeLeft, quizStarted, showScore])

  const questions = selectedTopic ? MOCK_QUIZ : MOCK_QUIZ

  const handleAnswerClick = (selectedIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: selectedIndex,
    })
  }

  const handleNext = () => {
    if (selectedAnswers[currentQuestion] === questions[currentQuestion].correct) {
      setScore(score + 1)
    }

    const nextQuestion = currentQuestion + 1
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion)
    } else {
      finishQuiz()
    }
  }

  const finishQuiz = () => {
    setShowScore(true)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowScore(false)
    setSelectedAnswers({})
    setQuizStarted(false)
    setTimeLeft(300)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!quizStarted) {
    return (
      <div className="quiz-container">
        <div className="quiz-welcome">
          <div className="welcome-icon">📝</div>
          <h2>Ready for a Quiz?</h2>
          <p>{questions.length} questions to test your knowledge</p>
          <p className="quiz-info">Time limit: 5 minutes</p>
          <button className="start-btn" onClick={() => setQuizStarted(true)}>
            Start Quiz
          </button>
        </div>
      </div>
    )
  }

  if (showScore) {
    const percentage = ((score / questions.length) * 100).toFixed(0)
    let resultMessage = ''
    
    if (percentage >= 90) resultMessage = 'Outstanding! Perfect mastery!'
    else if (percentage >= 80) resultMessage = 'Great job! Strong understanding!'
    else if (percentage >= 70) resultMessage = 'Good effort! Keep practicing!'
    else if (percentage >= 50) resultMessage = 'Getting there! Review and retry!'
    else resultMessage = 'Keep learning! Try again!'

    return (
      <div className="quiz-container">
        <div className="score-result">
          <div className="result-icon">
            {percentage >= 70 ? '🎉' : '📚'}
          </div>
          <h2>Quiz Complete!</h2>
          <div className="score-display">
            <span className="score-value">{score}</span>
            <span className="score-total">/ {questions.length}</span>
          </div>
          <p className="score-percentage">{percentage}%</p>
          <p className="result-message">{resultMessage}</p>

          <div className="result-breakdown">
            <div className="breakdown-item">
              <span>Correct Answers:</span>
              <span className="correct">{score}</span>
            </div>
            <div className="breakdown-item">
              <span>Wrong Answers:</span>
              <span className="wrong">{questions.length - score}</span>
            </div>
          </div>

          <button className="restart-btn" onClick={restartQuiz}>
            Retake Quiz
          </button>
        </div>
      </div>
    )
  }

  const isAnswered = currentQuestion in selectedAnswers
  const currentAnswer = selectedAnswers[currentQuestion]

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-progress-info">
          <span className="question-count">
            Question {currentQuestion + 1}/{questions.length}
          </span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>
        <div className="quiz-timer">
          <span className={timeLeft < 60 ? 'time-warning' : ''}>
            ⏱ {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      <div className="quiz-question-card">
        <h3>{questions[currentQuestion].question}</h3>
      </div>

      <div className="quiz-options">
        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            className={`quiz-option ${
              currentAnswer === index ? 'selected' : ''
            } ${
              showScore && index === questions[currentQuestion].correct
                ? 'correct'
                : showScore && currentAnswer === index
                ? 'incorrect'
                : ''
            }`}
            onClick={() => handleAnswerClick(index)}
            disabled={showScore}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="option-text">{option}</span>
            {showScore && index === questions[currentQuestion].correct && (
              <span className="option-indicator">✓</span>
            )}
            {showScore && currentAnswer === index && index !== questions[currentQuestion].correct && (
              <span className="option-indicator">✕</span>
            )}
          </button>
        ))}
      </div>

      {showScore && (
        <div className="explanation-box">
          <p className="explanation-label">Explanation:</p>
          <p>{questions[currentQuestion].explanation}</p>
        </div>
      )}

      <div className="quiz-actions">
        <button
          className="action-btn secondary"
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        <button
          className="action-btn primary"
          onClick={handleNext}
          disabled={!isAnswered}
        >
          {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  )
}
