import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { FavouritesContext } from '../contexts/FavouritesContext'

function CountryCard({ country }) {
  const { cca3, name, flags, population, region, capital } = country
  const { favourites, addFavourite, removeFavourite } = useContext(FavouritesContext)

  const isFavourite = !!favourites.find((c) => c.cca3 === cca3)

  function handleFavClick(e) {
    e.stopPropagation()
    e.preventDefault()
    if (isFavourite) {
      removeFavourite(country)
    } else {
      addFavourite(country)
    }
  }

  return (
    <Link to={`/country/${cca3}`} className="country-card-link">
      <article className="country-card">
        <button className={`fav-button ${isFavourite ? 'saved' : ''}`} onClick={handleFavClick} aria-pressed={isFavourite}>
          {isFavourite ? 'Saved' : 'Save'}
        </button>

        <img
          className="country-flag"
          src={flags?.png || flags?.svg}
          alt={`${name?.common ?? 'Country'} flag`}
        />
        <div className="country-card-body">
          <h3 className="country-name">{name?.common ?? 'Unknown Country'}</h3>
          <p>
            <strong>Population:</strong>{' '}
            {population != null ? population.toLocaleString() : 'N/A'}
          </p>
          <p>
            <strong>Region:</strong> {region ?? 'N/A'}
          </p>
          <p>
            <strong>Capital:</strong> {capital?.[0] ?? 'N/A'}
          </p>
        </div>
      </article>
    </Link>
  )
}

export default CountryCard
