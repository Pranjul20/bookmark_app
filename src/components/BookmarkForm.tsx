'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'

export default function AddBookmarkForm({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !url.trim()) return

    setLoading(true)
    try {
      const { error } = await supabase.from('bookmarks').insert([
        {
          user_id: userId,
          title: title.trim(),
          url: url.trim(),
        },
      ])

      if (error) throw error

      setTitle('')
      setUrl('')
      setIsOpen(false)
    } catch (error) {
      console.error('Error adding bookmark:', error)
      alert('Failed to add bookmark. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) {
    return (
  
      <div className="w-1/2 max-w-2xl mx-auto">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-[#5D45FD] hover:bg-[#4c36e0] text-white font-medium py-3 rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span className="text-xl">+</span>
          Add New Bookmark
        </button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Bookmark</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1.5">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My awesome website"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1.5">
            URL
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
            disabled={loading}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-[#5D45FD] hover:bg-[#4c36e0] text-white text-sm font-semibold py-2.5 rounded-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
              setTitle('')
              setUrl('')
            }}
            disabled={loading}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}