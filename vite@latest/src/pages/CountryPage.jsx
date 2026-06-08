import { useParams, useNavigate } from 'react-router-dom'
import useCountry from '../hooks/useCountry'

function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { country, loading, error } = useCountry(code)

  if (loading) {
    return (
      <section className="page country-page">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <p className="search-status">Loading country details...</p>
      </section>
    )
  }

  if (error || !country) {
    return (
      <section className="page country-page">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <p className="empty-state">{error || 'Country not found.'}</p>
      </section>
    )
  }

  const countryData = country
  const { name, flags, population, region, subregion, capital, languages, currencies, borders } = countryData

  return (
    <section className="page country-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="country-detail-container">
        <div className="country-detail-header">
          <img
            className="country-detail-flag"
            src={flags?.png || flags?.svg}
            alt={`${name?.common ?? 'Country'} flag`}
          />
          <div className="country-detail-info">
            <h2>{name?.common ?? 'Unknown Country'}</h2>
            <p className="official-name">
              <strong>Official Name:</strong> {name?.official ?? 'N/A'}
            </p>
          </div>
        </div>

        <div className="country-detail-body">
          <div className="detail-group">
            <h3>General Information</h3>
            <p>
              <strong>Population:</strong> {population != null ? population.toLocaleString() : 'N/A'}
            </p>
            <p>
              <strong>Region:</strong> {region ?? 'N/A'}
            </p>
            <p>
              <strong>Subregion:</strong> {subregion ?? 'N/A'}
            </p>
            <p>
              <strong>Capital:</strong> {capital?.[0] ?? 'N/A'}
            </p>
          </div>

          <div className="detail-group">
            <h3>Languages</h3>
            <p>
              {languages && Object.values(languages).length > 0
                ? Object.values(languages).join(', ')
                : 'N/A'}
            </p>
          </div>

          <div className="detail-group">
            <h3>Currencies</h3>
            <p>
              {currencies && Object.entries(currencies).length > 0
                ? Object.entries(currencies)
                    .map(([code, curr]) => `${curr.name} (${code})`)
                    .join(', ')
                : 'N/A'}
            </p>
          </div>

          {borders && borders.length > 0 && (
            <div className="detail-group">
              <h3>Border Countries</h3>
              <p>{borders.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default CountryPage
