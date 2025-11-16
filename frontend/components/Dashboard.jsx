import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import Header from './Header'
import SyllabusUpload from './SyllabusUpload'
import TopicsDisplay from './TopicsDisplay'
import FlashcardsView from './FlashcardsView'
import QuizView from './QuizView'
import Analytics from './Analytics'
import { MOCK_TOPICS } from '../constants/topics'
import '../styles/dashboard.css'

export default function Dashboard({ user, onLogout }) {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('topics')
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(null)

  useEffect(() => {
    const savedTopics = localStorage.getItem('userTopics')
    if (savedTopics) {
      setTopics(JSON.parse(savedTopics))
    }
  }, [])

  const handleUpload = (uploadedTopics) => {
    setLoading(true)
    setTimeout(() => {
      setTopics(uploadedTopics)
      localStorage.setItem('userTopics', JSON.stringify(uploadedTopics))
      setActiveTab('topics')
      setLoading(false)
    }, 500)
  }

  const handleSelectTopic = (topicId) => {
    const topic = topics.find(t => t.id === topicId)
    setSelectedTopic(topic)
    setActiveTab('flashcards')
  }

  const handleDeleteTopic = (topicId) => {
    const updatedTopics = topics.filter(t => t.id !== topicId)
    setTopics(updatedTopics)
    localStorage.setItem('userTopics', JSON.stringify(updatedTopics))
  }

  return (
    <div className="dashboard-container">
      <Header user={user} onLogout={onLogout} theme={theme} toggleTheme={toggleTheme} />

      <div className="dashboard-content">
        <div className="tabs-wrapper">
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
              disabled={!selectedTopic}
            >
              Flashcards
            </button>
            <button
              className={`tab ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
              disabled={!selectedTopic}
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
        </div>

        {loading && (
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p>Processing your content...</p>
          </div>
        )}

        <div className="tab-content">
          {activeTab === 'topics' && (
            <div className="topics-section">
              <SyllabusUpload onUpload={handleUpload} />
              <TopicsDisplay 
                topics={topics.length > 0 ? topics : MOCK_TOPICS} 
                onSelectTopic={handleSelectTopic}
                onDeleteTopic={handleDeleteTopic}
              />
            </div>
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView selectedTopic={selectedTopic} />
          )}

          {activeTab === 'quiz' && (
            <QuizView selectedTopic={selectedTopic} />
          )}

          {activeTab === 'analytics' && (
            <Analytics user={user} />
          )}
        </div>
      </div>
    </div>
  )
}
