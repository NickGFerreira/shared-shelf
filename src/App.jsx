import { Analytics } from "@vercel/analytics/react"
import { useState } from 'react'
import Shelf from './components/Shelf'

function App() {
  const [movies, setMovies] = useState([
    { id: 1, title: 'Spirited Away', year: 2001, genre: 'Fantasy', note: 'GOAT'},
    { id: 2, title: 'The Godfather', year: 1972, genre: 'Crime', note: 'You come to me? On the day of my daughter\'s wedding?'},
    { id: 3, title: 'Lord of the Rings: The Two Towers', year: 2002, genre: 'Fantasy', note: 'Gimli my man'},
    { id: 4, title: 'The Conjuring 2', year: 2016, genre: 'Horror', note: 'Best watched high'},
    { id: 5, title: 'Interstellar', year: 2014, genre: 'Sci-Fi', note: 'NEED to watch on a big screen'},
    { id: 6, title: 'The End of Evangelion', year: 1997, genre: 'Sci-Fi', note: 'Ts is so fucked'},
    { id: 7, title: '22 Jump Street', year: 2014, genre: 'Comedy', note: 'ngl, wish there was a third'},
    { id: 8, title: '12 Angry Men', year: 1957, genre: 'Crime', note: 'Such a classic, and a must watch'},
    { id: 9, title: 'Skyfall', year: 2012, genre: 'Action', note: 'Good luck 007'},
    { id: 10, title: 'Back to the Future', year: 1985, genre: 'Sci-fi', note: 'Perfect franchise to marathon'},
    { id: 11, title: 'Before Midnight', year: 2013, genre: 'Romance', note: 'Heartbreaking end to the trilogy'},
    { id: 12, title: 'White Chicks', year: 2004, genre: 'Comedy', note: 'Great for a quick laugh'},
    { id: 13, title: 'Ocean Waves', year: 1993, genre: 'Romance', note: 'Kinda mid but still a great ghibli film'},
    { id: 14, title: 'The Seventh Seal', year: 1957, genre: 'Fantasy', note: 'very unique and thought provoking'},
    { id: 15, title: 'Spider-Man: Brand New Day', year: 2026, genre: 'Action', note: 'Finally a good movie'}
  
  
  ])

  return (
    <>
      <h1>Shared Shelf</h1>
      <div className="infoLine">
        <h2 className="about">About</h2>
        <h2 className="git">GitHub</h2>
        <h2 className="randomize">Randomize</h2>
      </div>
      <Shelf movies={movies}/>
      <Analytics/>
    </>
  )
}



export default App