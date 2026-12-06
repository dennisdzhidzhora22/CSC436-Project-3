import { capitalize } from '../utility.js'

function MainContent({ pokemonInfo }) {
    const typeIds = pokemonInfo?.types.map((i) => i.type.url.split('/').filter(s => s !== "").pop())

    return (
        <div className="pokedex-info-sidebar-content">
            <header className="pokedex-info-sidebar-header">
                <h3 className="pokedex-info-sidebar-name">{capitalize(pokemonInfo?.name)}</h3>
                <p className="pokedex-info-sidebar-number">{'#' + pokemonInfo?.id}</p>
            </header>
            <div className="pokedex-info-sidebar-img-container">
                <img src={pokemonInfo?.sprites.other["official-artwork"].front_default} className="pokedex-info-sidebar-img" />
            </div>
            <div className="pokedex-info-sidebar-text pokedex-info-sidebar-text-types">
                <span>Types:</span>
                {typeIds.map((id, index) => <img key={index} className="type-icon" src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/${id}.png`} />)}
            </div>
            <p className="pokedex-info-sidebar-text">Height: {pokemonInfo?.height / 10}m</p>
            <p className="pokedex-info-sidebar-text">Weight: {pokemonInfo?.weight / 10}kg</p>
            <p className="pokedex-info-sidebar-text">Stats:</p>
        </div>
    )
}

export default function PokedexInfoSidebar({ selectedPokemon }) {
    return (
        <aside className="pokedex-info">
            {!selectedPokemon && <h3>Click 'View Info' to see detailed information.</h3>}
            {selectedPokemon && <MainContent pokemonInfo={selectedPokemon}/>}
        </aside>
    )
}
