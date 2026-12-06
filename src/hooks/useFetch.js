import { useState, useEffect } from 'react'
import { cachedFetch, isCached } from '../pokemonCache'

export default function useFetch(url, delay = 0) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true

    async function load() {
      if (delay && !isCached(url)) await new Promise(resolve => setTimeout(resolve, delay))
      if (!alive) return

      try {
        setData(null)
        setLoading(true)
        setError(null)

        const res = await cachedFetch(url)
        if (alive) setData(res)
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
