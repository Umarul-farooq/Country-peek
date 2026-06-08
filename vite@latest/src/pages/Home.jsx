import { useEffect, useMemo, useState } from 'react'
import CountryCard from '../components/CountryCard'
import FilterBar from '../components/FilterBar'

const API_URL = 'https://restcountries.com/v3.1/name'
const DEBOUNCE_DELAY = 400

function Home() {
  const [search, setSearch] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [region, setRegion] = useState('')
  const [sortOption, setSortOption] = useState('name-asc')

  useEffect(() => {
    const query = search.trim()

    if (!query) {
      setCountries([])
      setError('')
      setLoading(false)
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setLoading(true)
      setError('')

      fetch(`${API_URL}/${encodeURIComponent(query)}?fields=cca3,name,region,capital,population,flags`, {
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('No countries found')
          }
          return response.json()
        })
        .then((data) => {
          setCountries(data)
          setError(data.length === 0 ? 'No countries match your search.' : '')
        })
        .catch((fetchError) => {
          if (fetchError.name === 'AbortError') {
            return
          }
          setCountries([])
          setError('No countries match your search.')
        })
        .finally(() => {
          setLoading(false)
        })
    }, DEBOUNCE_DELAY)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [search])

  return (
    <section className="page home-page">
      <div className="page-heading">
        <h2>Home</h2>
        <p>Search for a country to explore.</p>
      </div>

      <form className="search-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search-input">Country search</label>
        <input
          id="search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search countries"
          placeholder="Type a country name..."
          autoComplete="off"
        />
      </form>

      <p className="search-status">
        Current search value: <strong>{search || 'No search yet'}</strong>
      </p>

      {loading && <p className="search-status">Loading...</p>}
      {!loading && error && <p className="empty-state">{error}</p>}

      {!loading && !error && countries.length > 0 && (
        <>
          <FilterBar region={region} setRegion={setRegion} sortOption={sortOption} setSortOption={setSortOption} />

          <div className="country-grid">
            {useMemo(() => {
              const items = countries.slice()

              const filtered = region ? items.filter((c) => c.region === region) : items

              if (sortOption === 'name-asc') {
                filtered.sort((a, b) => (a.name?.common || '').localeCompare(b.name?.common || ''))
              } else if (sortOption === 'population-desc') {
                filtered.sort((a, b) => (b.population || 0) - (a.population || 0))
              }

              return filtered.map((country) => <CountryCard key={country.cca3} country={country} />)
            }, [countries, region, sortOption])}
          </div>
        </>
      )}

      {!loading && !error && countries.length === 0 && search.trim() && (
        <p className="empty-state">No countries match your search.</p>
      )}
    </section>
  )
}

export default Home
