import { Analytics } from "@vercel/analytics/react"
import { useEffect, useState } from 'react'
import Shelf from './components/Shelf'
import MovieModal from './components/MovieModal'
import { supabase } from './supabaseClient'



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
      <h1>Shared Shelf</h1>
      <div className="infoLine">
        <h2 className="about">About</h2>
        <h2 className="git">GitHub</h2>
        <h2 className="randomize">Randomize</h2>
      </div>
        {loading ? (
            <p>Loading shelf...</p>
          ) : (
            <Shelf movies={movies} onSelect={setSelectedMovie} />
          )}      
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