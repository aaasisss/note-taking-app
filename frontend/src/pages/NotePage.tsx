import { useState } from 'react'
import { Button } from '../components/ui/button'
import { 
  ListTodo, 
  Brain, 
  Wallet, 
  BookOpen, 
  Lightbulb, 
  Calendar, 
  FileText,
  Plus,
  Trash2,
  Edit2
} from 'lucide-react'
import NewNoteModal from '../components/modals/NewNoteModal'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notesApi, Note } from '../lib/api'

interface Category {
  id: string
  name: string
  icon: React.ReactNode
  color: string
}

const categories: Category[] = [
  { id: 'todo', name: 'To-Do', icon: <ListTodo className="h-5 w-5" />, color: 'bg-blue-500' },
  { id: 'brainstorm', name: 'Brainstorm', icon: <Brain className="h-5 w-5" />, color: 'bg-purple-500' },
  { id: 'finances', name: 'Finances', icon: <Wallet className="h-5 w-5" />, color: 'bg-green-500' },
  { id: 'journal', name: 'Journal', icon: <BookOpen className="h-5 w-5" />, color: 'bg-yellow-500' },
  { id: 'ideas', name: 'Ideas', icon: <Lightbulb className="h-5 w-5" />, color: 'bg-orange-500' },
  { id: 'schedule', name: 'Schedule', icon: <Calendar className="h-5 w-5" />, color: 'bg-red-500' },
  { id: 'projects', name: 'Projects', icon: <FileText className="h-5 w-5" />, color: 'bg-indigo-500' },
]

export default function NotePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todo')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [noteToEdit, setNoteToEdit] = useState<Note | undefined>(undefined)
  const queryClient = useQueryClient()

  // Fetch notes for the selected category
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ['notes', selectedCategory],
    queryFn: () => notesApi.getNotesByCategory(selectedCategory),
  })

  // Create note mutation
  const createNoteMutation = useMutation({
    mutationFn: notesApi.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', selectedCategory] })
    },
  })

  // Update note mutation
  const updateNoteMutation = useMutation({
    mutationFn: ({ id, note }: { id: string; note: Partial<Note> }) => 
      notesApi.updateNote(id, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', selectedCategory] })
    },
  })

  // Delete note mutation
  const deleteNoteMutation = useMutation({
    mutationFn: notesApi.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', selectedCategory] })
    },
  })

  const handleSaveNote = (note: { title: string; content: string }, id?: string) => {
    if (id) {
      // Update existing note
      updateNoteMutation.mutate({ id, note })
    } else {
      // Create new note
      createNoteMutation.mutate({
        ...note,
        category: selectedCategory,
      })
    }
  }

  const handleDeleteNote = (id: string) => {
    deleteNoteMutation.mutate(id)
  }

  const handleEditNote = (note: Note) => {
    setNoteToEdit(note)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setNoteToEdit(undefined)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 min-h-screen flex">
        {/* Sidebar */}
        <div className="w-64 py-6 pr-4">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-indigo-100 dark:border-slate-700">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-4">Categories</h2>
            <div className="space-y-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'ghost'}
                  className={`w-full justify-start gap-2 ${
                    selectedCategory === category.id ? 'bg-indigo-100 dark:bg-slate-700' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <div className={`${category.color} p-1 rounded-md`}>
                    {category.icon}
                  </div>
                  {category.name}
                </Button>
              ))}
              <Button
                variant="outline"
                className="w-full justify-start gap-2 mt-4"
              >
                <Plus className="h-5 w-5" />
                Add Category
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 py-6">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-indigo-100 dark:border-slate-700 h-full">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
                {categories.find(c => c.id === selectedCategory)?.name}
              </h1>
              <Button onClick={() => {
                setNoteToEdit(undefined)
                setIsModalOpen(true)
              }}>
                <Plus className="h-5 w-5 mr-2" />
                New Note
              </Button>
            </div>
            
            {/* Notes List */}
            <div className="space-y-4">
              {isLoading ? (
                <div className="p-4 rounded-lg bg-indigo-50 dark:bg-slate-700/50 border border-indigo-100 dark:border-slate-600">
                  <p className="text-slate-600 dark:text-slate-300">Loading notes...</p>
                </div>
              ) : notes.length === 0 ? (
                <div className="p-4 rounded-lg bg-indigo-50 dark:bg-slate-700/50 border border-indigo-100 dark:border-slate-600">
                  <p className="text-slate-600 dark:text-slate-300">No notes yet. Click "New Note" to get started!</p>
                </div>
              ) : (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                        {note.title}
                      </h3>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:bg-slate-100 dark:hover:bg-slate-700"
                          onClick={() => handleEditNote(note)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:bg-red-100 dark:hover:bg-red-900/50"
                          onClick={() => handleDeleteNote(note.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                      {note.content}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New Note Modal */}
      <NewNoteModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveNote}
        category={categories.find(c => c.id === selectedCategory)?.name || 'Note'}
        noteToEdit={noteToEdit}
      />
    </div>
  )
} 