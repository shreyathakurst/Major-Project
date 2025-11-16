import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import Header from '../components/Header'
import SyllabusUpload from '../components/SyllabusUpload'
import TopicsDisplay from '../components/TopicsDisplay'
import FlashcardsView from '../components/FlashcardsView'
import QuizView from '../components/QuizView'
import Analytics from '../components/Analytics'
import '../styles/dashboard.css'

export default function Dashboard({ user, onLogout }) {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('topics')
  const [topics, setTopics] = useState([])
  const [flashcards, setFlashcards] = useState([])

  const handleUpload = (uploadedTopics) => {
    setTopics(uploadedTopics)
    setActiveTab('topics')
  }

  const handleStartFlashcards = (topicId) => {
    const topicFlashcards = flashcards.filter(fc => fc.topicId === topicId)
    setFlashcards(topicFlashcards)
    setActiveTab('flashcards')
  }

  return (
    <div className="dashboard-container">
      <Header user={user} onLogout={onLogout} theme={theme} toggleTheme={toggleTheme} />

      <div className="dashboard-content">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'topics' ? 'active' : ''}`}
            onClick={() => setActiveTab('topics')}
          >
            Topics
          </button>
          <button
            className={`tab ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            Flashcards
          </button>
          <button
            className={`tab ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            Quiz
          </button>
          <button
            className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'topics' && (
            <div>
              <SyllabusUpload onUpload={handleUpload} />
              <TopicsDisplay topics={topics} onSelectTopic={handleStartFlashcards} />
            </div>
          )}
          {activeTab === 'flashcards' && <FlashcardsView flashcards={flashcards} />}
          {activeTab === 'quiz' && <QuizView topics={topics} />}
          {activeTab === 'analytics' && <Analytics />}
        </div>
      </div>
    </div>
  )
}
