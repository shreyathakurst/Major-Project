import { useState, useEffect } from 'react'
import '../styles/analytics.css'

export default function Analytics({ user }) {
  const [stats, setStats] = useState({
    topicsLearned: 5,
    flashcardsReviewed: 24,
    quizzesCompleted: 3,
    currentStreak: 7,
    totalStudyTime: 342, // in minutes
    averageScore: 78,
  })

  const [weeklyData, setWeeklyData] = useState([
    { day: 'Mon', minutes: 45, cards: 12 },
    { day: 'Tue', minutes: 60, cards: 15 },
    { day: 'Wed', minutes: 30, cards: 8 },
    { day: 'Thu', minutes: 75, cards: 20 },
    { day: 'Fri', minutes: 50, cards: 14 },
    { day: 'Sat', minutes: 90, cards: 25 },
    { day: 'Sun', minutes: 52, cards: 16 },
  ])

  const [timePeriod, setTimePeriod] = useState('week')

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes))

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>Your Learning Analytics</h2>
        <div className="time-period-selector">
          <button
            className={`period-btn ${timePeriod === 'week' ? 'active' : ''}`}
            onClick={() => setTimePeriod('week')}
          >
            Week
          </button>
          <button
            className={`period-btn ${timePeriod === 'month' ? 'active' : ''}`}
            onClick={() => setTimePeriod('month')}
          >
            Month
          </button>
          <button
            className={`period-btn ${timePeriod === 'all' ? 'active' : ''}`}
            onClick={() => setTimePeriod('all')}
          >
            All Time
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats.topicsLearned}</div>
          <div className="stat-label">Topics Learned</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🃏</div>
          <div className="stat-value">{stats.flashcardsReviewed}</div>
          <div className="stat-label">Flashcards Reviewed</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-value">{stats.quizzesCompleted}</div>
          <div className="stat-label">Quizzes Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{stats.currentStreak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏱</div>
          <div className="stat-value">{formatTime(stats.totalStudyTime)}</div>
          <div className="stat-label">Total Study Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value">{stats.averageScore}%</div>
          <div className="stat-label">Average Score</div>
        </div>
      </div>

      <div className="activity-section">
        <h3>Weekly Activity</h3>
        <div className="activity-chart">
          <div className="chart-bars">
            {weeklyData.map((data, index) => (
              <div key={index} className="bar-container">
                <div className="bar-wrapper">
                  <div className="bar-label">{data.day}</div>
                  <div className="bar-item">
                    <div
                      className="bar-fill"
                      style={{ height: `${(data.minutes / maxMinutes) * 200}px` }}
                      title={`${data.minutes} minutes, ${data.cards} cards`}
                    ></div>
                  </div>
                  <div className="bar-value">{data.minutes}m</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="achievements-section">
        <h3>Achievements</h3>
        <div className="achievements-grid">
          <div className="achievement-badge unlocked">
            <span className="badge-icon">🌟</span>
            <span className="badge-name">Quick Learner</span>
          </div>
          <div className="achievement-badge unlocked">
            <span className="badge-icon">🔥</span>
            <span className="badge-name">7 Day Streak</span>
          </div>
          <div className="achievement-badge unlocked">
            <span className="badge-icon">🎯</span>
            <span className="badge-name">90% Quiz</span>
          </div>
          <div className="achievement-badge locked">
            <span className="badge-icon">👑</span>
            <span className="badge-name">Master</span>
          </div>
        </div>
      </div>
    </div>
  )
}
