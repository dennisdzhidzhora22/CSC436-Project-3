import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import PokemonInfoCard from './components/PokemonInfoCard.jsx'
import { PokemonSkeletonCard } from './components/PokemonInfoCard.jsx'
import PokedexInfoSidebar from './components/PokedexInfoSidebar.jsx'
import useFetch from './hooks/useFetch.js'
import './App.css'

function ErrorContent({ error, onRetry }) {
  return (
    <div>
      <h3 className="pokedex-error">Couldn't fetch main Pokemon list: {error}</h3>
      <button onClick={onRetry}>Retry</button>
    </div>
  )
}

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [page, setPage] = useState(1)
  const itemsPerPage = 25
  const [selectedPokemonInfo, setSelectedPokemonInfo] = useState(null)

  const [listFetchSimulateError, setListFetchSimulateError] = useState(false)
  const [cardFetchSimulateError, setCardFetchSimulateError] = useState(false)

  // Fetch references to all Pokemon (not their actual data yet, just a list of them)
  let url = "https://pokeapi.co/api/v2/pokemon?limit=1351"
  if (listFetchSimulateError) url = "errortest" + url
  console.log(url)
  const { data: pokemon, loading, error, retry } = useFetch(url)

  // Filter references to Pokemon that are visible by searchQuery and page
  const query = searchQuery.toLowerCase().trim();
  const filteredPokemon = pokemon ? (query ? pokemon.results.filter((p) => p.name.toLowerCase().includes(query)) : pokemon.results) : []
  const visiblePokemon = filteredPokemon.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  const lastPage = Math.max(Math.ceil(filteredPokemon.length / itemsPerPage), 1)

  const handleViewInfo = (pokemonInfo) => {
    setSelectedPokemonInfo(pokemonInfo)
  }
  const handleListFetchSimulateError = () => {
    setListFetchSimulateError(listFetchSimulateError => !listFetchSimulateError)
  }
  const handleCardFetchSimulateError = () => {
    setCardFetchSimulateError(cardFetchSimulateError => !cardFetchSimulateError)
  }

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="pokedex-grid">
          <div className="filters">
            <input className="search-bar" type="text" value={searchQuery} placeholder="Search"
              onChange={(e) => {setSearchQuery(e.target.value); setPage(1)}} />
            <div className="page-controller">
              <button onClick={() => setPage(prevPage => Math.max(1, prevPage - 1))} disabled={page === 1} className="page-btn" >←</button>
              <span> Page {page} </span>
              <button onClick={() => setPage(prevPage => Math.min(lastPage, prevPage + 1))} disabled={page === lastPage} className="page-btn" >→</button>
            </div>
            <div className="debug-checkboxes">
              <label>
                <input type="checkbox" checked={listFetchSimulateError} onChange={() => handleListFetchSimulateError()} />
                Simulate Pokemon List Fetch Error
              </label>
              <label>
                <input type="checkbox" checked={cardFetchSimulateError} onChange={() => handleCardFetchSimulateError()} />
                Simulate Card Fetch Error
              </label>
            </div>
          </div>

          {error && <ErrorContent error={error} onRetry={retry} />}
          {pokemon && visiblePokemon.length === 0 && <h2>No matching Pokemon found.</h2>}
          <div className="pokedex-cards">
            {loading && Array.from({ length: itemsPerPage }, (_, index) => <PokemonSkeletonCard key={index} />)}
            {pokemon && visiblePokemon.map((pkmn) => <PokemonInfoCard key={pkmn.url} url={pkmn.url} onViewInfo={handleViewInfo} simulateError={cardFetchSimulateError} />)}
          </div>
        </section>

        <PokedexInfoSidebar selectedPokemon={selectedPokemonInfo} />
      </main>

      <Footer />
    </div>
  )
}

export default App
