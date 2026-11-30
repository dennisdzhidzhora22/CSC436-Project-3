import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import PokemonInfoCard from './components/PokemonInfoCard.jsx'
import PokedexInfoSidebar from './components/PokedexInfoSidebar.jsx'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [page, setPage] = useState(1)
  const itemsPerPage = 25

  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true) 
  const [error, setError] = useState(null)

  // Fetch references to all Pokemon (not their actual data yet)
  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1351")
        if (!res.ok) throw new Error("HTTP " + res.status)
        const data = await res.json()
        setPokemon(data.results)

      } catch(err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Filter references to Pokemon that are visible by searchQuery and page
  const query = searchQuery.toLowerCase().trim();
  const filteredPokemon = query ? pokemon.filter((p) => p.name.toLowerCase().includes(query)) : pokemon
  const visiblePokemon = filteredPokemon.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="pokedex-grid">
          <div className="filters">
            <input type="text" value={searchQuery} placeholder="Search" 
              onChange={(e) => {setSearchQuery(e.target.value); setPage(1)}} />
          </div>
          <button onClick={() => setPage(prevPage => prevPage + 1)} >+</button>
          <p>Page {page}</p>
          <button onClick={() => setPage(prevPage => Math.max(1, prevPage - 1))} >-</button>
          test123

          <p>{loading ? "Loading" : "Not loading"}</p>
          <p>{error != null ? error : ""}</p>
          <p>{pokemon.length !== 0 ? "We have the Pokemon" : "Blank"}</p>

          {visiblePokemon.map((pkmn) => <PokemonInfoCard key={pkmn.url} url={pkmn.url} name={pkmn.name} />)}
        </section>

        <PokedexInfoSidebar />
      </main>

      <Footer />
    </div>
  )
}

export default App
