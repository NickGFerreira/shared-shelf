import MovieSpine from './MovieSpine'

const MAX_SLOTS = 15

function Shelf({ movies, onSelect }) {
    const emptySlots = Math.max(0,MAX_SLOTS - movies.length)
    
    return(
        <ul className="shelf">
            {movies.map(movie => (
                <MovieSpine key={movie.id} movie={movie} onSelect={onSelect}/>
            ))}
            {Array.from({ length: emptySlots}, (_, i) => (
                <li key={`empty-${i}`} className="movieSpine empty">
                    Empty slot
                </li>
            ))}
        </ul>  
        
    )
}

export default Shelf