import { useState, useEffect } from 'react'
import { cachedFetch } from '../pokemonCache'
import useFetch from '../hooks/useFetch'

function capitalize(str) {
    if (str.length === 0) {
        return str
    }
    return str[0].toUpperCase() + str.slice(1)
}

export default function PokemonInfoCard({ url = "", name }) {
    const { data: pokemonInfo, loading, error } = useFetch(url, 200)

    return (
        <article>
            <br/>
            <p>{pokemonInfo?.name && capitalize(pokemonInfo.name)}</p>
            <p>{loading ? "Loading..." : "Loaded"}</p>
            <p>{error}</p>
            <br/>
        </article>
    )
}
