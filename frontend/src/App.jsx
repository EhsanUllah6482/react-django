import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const API = 'http://127.0.0.1:8000/api'

  // FETCH NOTES
  const fetchNotes = async () => {
    const response = await axios.get(`${API}/notes/`)
    setNotes(response.data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  // CREATE NOTE
  const createNote = async () => {
    if (!title || !description) return

    await axios.post(`${API}/notes/create/`, {
      title,
      description,
    })

    setTitle('')
    setDescription('')
    fetchNotes()
  }

  // DELETE NOTE
  const deleteNote = async (id) => {
    await axios.delete(`${API}/notes/delete/${id}/`)
    fetchNotes()
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Notes App</h1>
        <p style={styles.subheading}>
          React + Django CRUD Application
        </p>

        {/* FORM */}
        <div style={styles.formCard}>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
          />

          <button onClick={createNote} style={styles.addButton}>
            Add Note
          </button>
        </div>

        {/* NOTES */}
        <div style={styles.notesGrid}>
          {notes.map((note) => (
            <div key={note.id} style={styles.noteCard}>
              <h2 style={styles.noteTitle}>{note.title}</h2>

              <p style={styles.noteDescription}>
                {note.description}
              </p>

              <button
                onClick={() => deleteNote(note.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background:
      'linear-gradient(to right, #141e30, #243b55)',
    padding: '40px',
    fontFamily: 'Arial',
  },

  container: {
    maxWidth: '1100px',
    margin: '0 auto',
  },

  heading: {
    color: 'white',
    fontSize: '48px',
    marginBottom: '10px',
    textAlign: 'center',
  },

  subheading: {
    color: '#d1d5db',
    textAlign: 'center',
    marginBottom: '40px',
    fontSize: '18px',
  },

  formCard: {
    background: 'white',
    padding: '30px',
    borderRadius: '20px',
    marginBottom: '40px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
  },

  input: {
    width: '100%',
    padding: '15px',
    marginBottom: '20px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
  },

  textarea: {
    width: '100%',
    padding: '15px',
    minHeight: '120px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    fontSize: '16px',
    resize: 'none',
    outline: 'none',
    marginBottom: '20px',
  },

  addButton: {
    background: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '14px 24px',
    borderRadius: '12px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },

  notesGrid: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
  },

  noteCard: {
    background: 'white',
    borderRadius: '18px',
    padding: '25px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    transition: '0.3s',
  },

  noteTitle: {
    marginBottom: '15px',
    color: '#111827',
  },

  noteDescription: {
    color: '#4b5563',
    lineHeight: '1.6',
    marginBottom: '20px',
  },

  deleteButton: {
    background: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
}

export default App