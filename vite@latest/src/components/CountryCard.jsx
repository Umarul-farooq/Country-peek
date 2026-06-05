import { Link } from 'react-router-dom'

function CountryCard({ country }) {
  const { cca3, name, flags, population, region, capital } = country

  return (
    <Link to={`/country/${cca3}`} className="country-card-link">
      <article className="country-card">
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
