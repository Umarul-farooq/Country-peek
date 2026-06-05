import { NavLink } from 'react-router-dom'

function Header() {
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
      </div>
    </header>
  )
}

export default Header
