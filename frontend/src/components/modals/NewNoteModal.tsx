import { useState, useEffect } from 'react'
import { Button } from '../ui/button'
import { Save } from 'lucide-react'
import { Modal } from '../ui/modal'

interface Note {
  id: string
  title: string
  content: string
}

interface NewNoteModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (note: { title: string; content: string }, id?: string) => void
  category: string
  noteToEdit?: Note
}

export default function NewNoteModal({ isOpen, onClose, onSave, category, noteToEdit }: NewNoteModalProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title)
      setContent(noteToEdit.content)
    } else {
      setTitle('')
      setContent('')
    }
  }, [noteToEdit])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ title, content }, noteToEdit?.id)
    setTitle('')
    setContent('')
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${noteToEdit ? 'Edit' : 'New'} ${category} Note`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter note title"
            required
          />
        </div>

        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
          >
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[200px]"
            placeholder="Write your note here..."
            required
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-slate-200 dark:border-slate-700"
          >
            Cancel
          </Button>
          <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
            <Save className="h-4 w-4 mr-2" />
            {noteToEdit ? 'Update' : 'Save'} Note
          </Button>
        </div>
      </form>
    </Modal>
  )
} 