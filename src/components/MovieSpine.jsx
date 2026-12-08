

function MovieSpine({ movie, onSelect }) {
    return (
        <li className="movieSpine" onClick={() => onSelect(movie)}>
            <div className="spine"></div>
            <div className="cover">
                <h2 className="title">{movie.title}</h2>
                <span className="genre">{movie.genre}</span>
                <span className="year">{movie.year}</span>
                
                <br>
                
                </br>
                <p className="note">{movie.note}</p>
            </div>
        </li>
    )
}

export default MovieSpine