
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('myNotes')
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes))
  }, [notes])

  function addNote() {
    if (!title.trim() || !content.trim()) {
      alert('Please enter title and note!')
      return
    }

    if (editId !== null) {
      setNotes(notes.map(note =>
        note.id === editId
          ? { ...note, title, content }
          : note
      ))
      setEditId(null)
    } else {
      setNotes([...notes, {
        id: Date.now(),
        title,
        content
      }])
    }

    setTitle('')
    setContent('')
  }

  function editNote(note) {
    setTitle(note.title)
    setContent(note.content)
    setEditId(note.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function deleteNote(id) {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id))
    }
  }

  function cancelEdit() {
    setTitle('')
    setContent('')
    setEditId(null)
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header>
        <h1>My Notes</h1>
        <p>Organize your thoughts in one place.</p>
      </header>

      <main>
        <section className="note-form">
          <h2>{editId !== null ? 'Edit Note' : 'Create a Note'}</h2>

          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={e => setContent(e.target.value)}
          />

          <button onClick={addNote}>
            {editId !== null ? 'Update Note' : '+ Add Note'}
          </button>

          {editId !== null && (
            <button className="cancel-btn" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </section>

        <section className="notes-section">
          <h2>My Notes ({filteredNotes.length})</h2>

          <input
            className="search-input"
            type="text"
            placeholder="Search your notes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="notes-grid">
            {filteredNotes.length > 0 ? (
              filteredNotes.map(note => (
                <div className="note-card" key={note.id}>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>

                  <button onClick={() => editNote(note)}>
                    Edit
                  </button>

                  <button onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <p className="empty-message">
                No notes found. Create your first note!
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
