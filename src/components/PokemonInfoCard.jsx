import useFetch from '../hooks/useFetch'
import { capitalize } from '../utility.js'
import { Skeleton } from '../skeleton/Skeleton.jsx'

function SkeletonContent() {
    return (
        <div className="pokemon-info-card-skeleton">
            <Skeleton height="1.25rem" borderRadius="1rem" />
            <Skeleton height="1rem" width="75%" borderRadius="1rem" marginBottom="1.9rem" />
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
            <button className="pokemon-info-card-view-info-btn" onClick={() => onViewInfo(pokemonInfo)}>View Info</button>
        </div>
    )
}

function ErrorContent({ error, onRetry }) {
    return (
        <div className="pokemon-info-card-error">
            <h3 className="pokemon-info-card-name">Couldn't fetch this Pokemon: Error {error}</h3>
            <button onClick={onRetry} >Retry</button>
        </div>
    )
}

export default function PokemonInfoCard({ url = "", onViewInfo, simulateError = false }) {
    if (simulateError) url += "errortest"
    const { data: pokemonInfo, loading, error, retry } = useFetch(url, 200)

    return (
        <article className="pokemon-info-card">
            {loading && <SkeletonContent />}
            {error && <ErrorContent error={error} onRetry={retry} />}
            {pokemonInfo && <MainContent pokemonInfo={pokemonInfo} onViewInfo={onViewInfo} />}
        </article>
    )
}

export function PokemonSkeletonCard() {
    return (
        <article className="pokemon-info-card">
            <SkeletonContent />
        </article>
    )
}
