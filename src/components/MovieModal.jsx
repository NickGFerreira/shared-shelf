import {useState } from 'react'
import LeaveForm from './LeaveForm'

function MovieModal({ movie, onSwap, onClose}) {
    const [step, setStep] = useState('details')

    return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {step === 'details' ? (
          <>
            <h2>{movie.title}</h2>
            <p>{movie.year} · {movie.genre}</p>
            <p>{movie.note}</p>
            <button onClick={() => setStep('leave')}>Take this movie</button>
            <button onClick={onClose}>Close</button>
          </>
        ) : (
          <LeaveForm
            onSubmit={newMovie => onSwap(movie.id, newMovie)}
            onBack={() => setStep('details')}
          />
        )}
      </div>
    </div>
  )
}

export default MovieModal