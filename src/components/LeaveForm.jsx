import { useState } from 'react'

function LeaveForm({ onSubmit, onBack}) {
    const [title, setTitle] = useState('')
    const [year, setYear] = useState('')
    const [genre, setGenre] = useState('')
    const [note, setNote] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        onSubmit({
            title: title.trim(),
            year: Number(year),
            genre: genre.trim(),
            note: note.trim(),
        })
    }

    return (
    <form onSubmit={handleSubmit} className="leaveForm">
      <h2>Leave a movie in its place</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
      <input value={year} onChange={e => setYear(e.target.value)} placeholder="Year" type="number" required />
      <input value={genre} onChange={e => setGenre(e.target.value)} placeholder="Genre" required />
      <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Your note" maxLength={200} required />
      <button type="submit">Swap</button>
      <button type="button" onClick={onBack}>Back</button>
    </form>
  )
}

export default LeaveForm