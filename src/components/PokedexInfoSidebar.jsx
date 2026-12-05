import { capitalize } from '../utility.js'

export default function PokedexInfoSidebar({ selectedPokemon }) {
    return (
        <aside className="pokedex-info">
            <p>Click 'View Info' to see detailed information</p>
            {selectedPokemon && <p>{capitalize(selectedPokemon.name) + " " + selectedPokemon.id}</p>}
        </aside>
    )
}
