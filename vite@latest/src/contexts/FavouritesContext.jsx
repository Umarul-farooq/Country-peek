import React, { createContext, useEffect, useReducer } from 'react'

const STORAGE_KEY = 'favourites'

export const FavouritesContext = createContext()

function favouritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE': {
      const exists = state.find((c) => c.cca3 === action.payload.cca3)
      if (exists) return state
      return [...state, action.payload]
    }
    case 'REMOVE_FAVOURITE': {
      return state.filter((c) => c.cca3 !== action.payload.cca3)
    }
    default:
      return state
  }
}

export function FavouritesProvider({ children }) {
  const [favourites, dispatch] = useReducer(favouritesReducer, [], () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
    } catch (e) {
      // ignore write errors
    }
  }, [favourites])

  const addFavourite = (country) => dispatch({ type: 'ADD_FAVOURITE', payload: country })
  const removeFavourite = (country) => dispatch({ type: 'REMOVE_FAVOURITE', payload: country })

  return (
    <FavouritesContext.Provider value={{ favourites, addFavourite, removeFavourite }}>
      {children}
    </FavouritesContext.Provider>
  )
}

export default FavouritesProvider
