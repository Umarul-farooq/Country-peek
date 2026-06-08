import { useEffect, useState } from 'react'

const API_URL = 'https://restcountries.com/v3.1/alpha'

function useCountry(code) {
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!code) {
      setCountry(null)
      setError('')
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError('')

    fetch(`${API_URL}/${encodeURIComponent(code)}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Country not found')
        }
        return response.json()
      })
      .then((data) => {
        setCountry(data)
        setError('')
      })
      .catch((fetchError) => {
        if (fetchError.name === 'AbortError') {
          return
        }
        setCountry(null)
        setError('Failed to load country details.')
      })
      .finally(() => {
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [code])

  return { country, loading, error }
}

export default useCountry
