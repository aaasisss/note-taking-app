import axios from 'axios'

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Types
export interface Note {
  id: string
  title: string
  content: string
  category: string
  createdAt: string
}

// API Endpoints
export const notesApi = {
  // Get all notes
  getAllNotes: () => api.get<Note[]>('/notes').then(res => res.data),

  // Get notes by category
  getNotesByCategory: (category: string) => 
    api.get<Note[]>(`/notes?category=${category}`).then(res => res.data),

  // Create a new note
  createNote: (note: Omit<Note, 'id' | 'createdAt'>) => 
    api.post<Note>('/notes', note).then(res => res.data),

  // Update a note
  updateNote: (id: string, note: Partial<Note>) => 
    api.put<Note>(`/notes/${id}`, note).then(res => res.data),

  // Delete a note
  deleteNote: (id: string) => 
    api.delete(`/notes/${id}`).then(res => res.data),
}

// Mock data for development
export const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Complete Project',
    content: 'Finish the note-taking app by implementing all features',
    category: 'todo',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Budget Planning',
    content: 'Create a monthly budget for groceries and utilities',
    category: 'finances',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'App Ideas',
    content: 'Brainstorm new features for the note-taking app',
    category: 'brainstorm',
    createdAt: new Date().toISOString(),
  },
] 