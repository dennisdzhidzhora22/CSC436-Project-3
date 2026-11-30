import { useState, useEffect } from 'react'

function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1)
}

export default function PokemonInfoCard({ url = "", name }) {
    const [pokemonInfo, setPokemonInfo] = useState({})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        let alive = true

        async function loadPokemonInfo() {
            await new Promise(resolve => setTimeout(resolve, 200))
            if (!alive) return

            try {
                setLoading(true)
                setError(null)

                const res = await fetch(url)
                if (!res.ok) throw new Error("HTTP " + res.status)
                const data = await res.json()
                if (alive) setPokemonInfo(data)
            } catch(err) {
                if (alive) setError(err.message)
            } finally {
                if (alive) setLoading(false)
            }
        }
        loadPokemonInfo()

        return () => { alive = false }
    }, [url])

    return (
        <article>
            <br/>
            <p>{pokemonInfo.name ? capitalize(pokemonInfo.name) : ""}</p>
            <p>{loading ? "Loading..." : "Loaded"}</p>
            <p>{error ? error : ""}</p>
            <br/>
        </article>
    )
}