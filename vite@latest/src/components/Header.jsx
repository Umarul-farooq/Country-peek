import { NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <h1>CountryPeek</h1>
          <p>Discover countries and save your favourites.</p>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/favourites" className={({ isActive }) => (isActive ? 'active' : '')}>
            Favourites
          </NavLink>
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label="Toggle theme">
            {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
