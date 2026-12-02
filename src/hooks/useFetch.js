import { useState, useEffect } from 'react'
import { cachedFetch } from '../pokemonCache'

export default function useFetch(url, delay = 0) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true

    async function load() {
      if (delay) await new Promise(resolve => setTimeout(resolve, delay))
      if (!alive) return

      try {
        setLoading(true)
        setError(null)

        const res = await cachedFetch(url)
        if (!res.ok) throw new Error("HTTP " + res.status)
        const data = await res.json()
        if (alive) setData(data)
      } catch(err) {
        if (alive) setError(err.message)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()

    return () => { alive = false }

  }, [url, delay])

  return { data, loading, error }
}
