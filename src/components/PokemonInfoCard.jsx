import useFetch from '../hooks/useFetch'
import { Skeleton } from '../skeleton/Skeleton.jsx'

function capitalize(str) {
    if (str.length === 0) {
        return str
    }
    return str[0].toUpperCase() + str.slice(1)
}

function SkeletonContent() {
    return (
        <div className="pokemon-info-card-skeleton">
            <Skeleton height="1.25rem" borderRadius="1rem" />
            <Skeleton height="1rem" width="75%" borderRadius="1rem" marginBottom="0.6rem" />
            <Skeleton height="150px" borderRadius="0.75rem" />
        </div>
    )
}

function MainContent({ pokemonInfo, onViewInfo }) {
    return (
        <div className="pokemon-info-card-content">
            <header className="pokemon-info-card-header">
                <h3 className="pokemon-info-card-name">{pokemonInfo?.name && capitalize(pokemonInfo.name)}</h3>
                <p className="pokemon-info-card-number">{pokemonInfo?.id && "#" + pokemonInfo.id}</p>
            </header>
            <img src={pokemonInfo?.sprites.other["official-artwork"].front_default} className="pokemon-info-card-img" />
            <button onClick={() => onViewInfo(pokemonInfo)}>View Info</button>
        </div>
    )
}

export default function PokemonInfoCard({ url = "", onViewInfo }) {
    const { data: pokemonInfo, loading, error } = useFetch(url, 200)

    return (
        <article className="pokemon-info-card">
            {loading && <SkeletonContent />}
            {error && <p className="pokemon-info-card-error">{error}</p>}
            {pokemonInfo && <MainContent pokemonInfo={pokemonInfo} onViewInfo={onViewInfo} />}
        </article>
    )
}
