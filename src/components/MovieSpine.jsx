

function MovieSpine({ movie }) {
    return (
        <li className="movieSpine">
            <div className="spine"></div>
            <div className="cover">
                <h2 className="title">{movie.title}</h2>
                <p className="genre">{movie.genre}</p>
                <span className="year">{movie.year}</span>
                
                <br>
                
                </br>
                <p className="note">{movie.note}</p>
            </div>
        </li>
    )
}

export default MovieSpine