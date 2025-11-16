import '../styles/header.css'

export default function Header({ user, onLogout, theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Learn Smarter</h1>
        <div className="header-actions">
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <span className="user-name">{user?.name}</span>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
