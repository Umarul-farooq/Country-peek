import { useState } from 'react'

function Home() {
  const [search, setSearch] = useState('')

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
          placeholder="Type a country name..."
        />
      </form>
      <p className="search-status">
        Current search value: <strong>{search || 'No search yet'}</strong>
      </p>
    </section>
  )
}

export default Home
