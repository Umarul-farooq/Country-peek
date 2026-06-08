import React from 'react'

function FilterBar({ region, setRegion, sortOption, setSortOption }) {
  return (
    <div className="filter-bar" role="toolbar" aria-label="Filter and sort">
      <label>
        Region:
        <select aria-label="Filter by region" value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
          <option value="Antarctic">Antarctic</option>
        </select>
      </label>

      <label>
        Sort by:
        <select aria-label="Sort results" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="name-asc">Name (A–Z)</option>
          <option value="population-desc">Population (High–Low)</option>
        </select>
      </label>
    </div>
  )
}

export default FilterBar
