import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import LoginForm from '../components/LoginForm'
import SignupForm from '../components/SignupForm'
import '../styles/auth.css'

export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="auth-container">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <div className="auth-box">
        <div className="auth-header">
          <h1>Learn Smarter</h1>
          <p>Intelligent Learning Assistant</p>
        </div>

        {isLogin ? (
          <LoginForm onLogin={onLogin} />
        ) : (
          <SignupForm onSignup={() => setIsLogin(true)} />
        )}

        <div className="auth-toggle">
          <span>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
          </span>
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="toggle-link"
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  )
}
