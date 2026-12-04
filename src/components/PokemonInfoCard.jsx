import useFetch from '../hooks/useFetch'
import loadingCircle from '../assets/pending_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'

function capitalize(str) {
    if (str.length === 0) {
        return str
    }
    return str[0].toUpperCase() + str.slice(1)
}

export default function PokemonInfoCard({ url = "" }) {
    const { data: pokemonInfo, loading, error } = useFetch(url, 200)

    return (
        <article className="pokemon-info-card">
            <p className="pokemon-info-card-name">{pokemonInfo?.name && capitalize(pokemonInfo.name)}</p>
            <p className="pokemon-info-card-loading">{loading ? "Loading..." : "Loaded"}</p>
            {error && <p className="pokemon-info-card-error">{error}</p>}
            <img src={loading ? loadingCircle : pokemonInfo?.sprites.other["official-artwork"].front_default} className="pokemon-info-card-img" />
            <button>View Info</button>
        </article>
    )
}
