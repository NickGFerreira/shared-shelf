import { Analytics } from "@vercel/analytics/react"
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { Routes, Route, Link } from 'react-router'
import Shelf from './components/Shelf'
import MovieModal from './components/MovieModal'
import About from './pages/About'

function App() {
  const [movies, setMovies] = useState([])
  const[loading, setLoading] = useState(true)
  const [selectedMovie, setSelectedMovie] = useState(null)

  async function loadMovies() {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at')

    if (error) {
      console.error(error)
    } else {
      setMovies(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadMovies()
  }, [])

  async function handleSwap(takeId, newMovie) {
  const { error } = await supabase.rpc('swap_movie', {
    take_id: takeId,
    new_title: newMovie.title,
    new_year: newMovie.year,
    new_genre: newMovie.genre,
    new_note: newMovie.note,
    new_tmdb_id: null,
  })

  if (error) {
    console.error(error)
    alert(error.message)
    return
  }

  setSelectedMovie(null)
  await loadMovies()
}

  return (
    <>
      <h1><Link to="/" className="title">Shared Shelf</Link></h1>
      <div className="infoLine">
        <Link to="/about" className="about">About</Link>
        <a href="https://github.com/NickGFerreira/shared-shelf" className="git">Github</a>
        <h2 className="randomize">Randomize</h2>
      </div>

        <Routes>
          <Route
            path="/"
            element={
              loading ? (
                <p>Loading shelf...</p>
              ) : (
                <Shelf movies={movies} onSelect={setSelectedMovie} />
              )
            }
            />
            <Route path="/about" element={<About />} />
        </Routes>    

        {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onSwap={handleSwap}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      <Analytics/>
    </>
  )
}



export default App