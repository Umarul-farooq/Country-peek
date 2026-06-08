import { useContext } from 'react'
import { FavouritesContext } from '../contexts/FavouritesContext'
import CountryCard from '../components/CountryCard'

function Favourites() {
  const { favourites } = useContext(FavouritesContext)

  return (
    <section className="page favourites-page">
      <div className="page-heading">
        <h2>Favourites</h2>
        <p>Saved countries will appear here when you add them.</p>
      </div>

      {favourites.length === 0 ? (
        <div className="empty-state">
          <p>No favourite countries yet.</p>
        </div>
      ) : (
        <div className="country-grid">
          {favourites.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favourites
