import MovieSpine from './MovieSpine'

function Shelf({ movies }) {
    return(
        <ul className="shelf">
            {movies.map(movie => (
                <MovieSpine key={movie.id} movie={movie}/>
            ))}
        </ul>  
    )
}

export default Shelf