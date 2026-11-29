import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import PokemonCard from './components/PokemonCard.jsx'
import PokedexInfoSidebar from './components/PokedexInfoSidebar.jsx'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState("")

  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true) 
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true

    async function load() {
      await new Promise(resolve => setTimeout(resolve, 200))
      if (!alive) return

      try {
        setLoading(true)
        setError(null)

        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=25")
        if (!res.ok) throw new Error("HTTP " + res.status)
        const data = await res.json()
        if (alive) setPokemon(data.results)

      } catch(err) {
        if (alive) setError(err.message)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()

    return () => { alive = false }
  }, [])

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="pokedex-grid">
          <div className="filters">
            <input type="text" value={searchQuery} placeholder="Search" 
              onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          test123

          <p>{loading ? "Loading" : "Not loading"}</p>
          <p>{error != null ? error : ""}</p>
          <p>{pokemon.length !== 0 ? "We have the Pokemon" : "Blank"}</p>
        </section>

        <PokedexInfoSidebar />
      </main>

      <Footer />
    </div>
  )
}

export default App
