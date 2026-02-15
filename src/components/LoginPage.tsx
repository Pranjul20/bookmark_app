import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import LoginButton from './components/LoginButton'

export default async function LoginPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-3xl shadow-xl p-12 max-w-lg w-full mx-4">
        <div className="flex flex-col items-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
              />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Smart Bookmark
          </h1>
          <p className="text-base text-gray-600 mb-8 text-center">
            Save and organize your favorite links
          </p>

          {/* Login Button */}
          <LoginButton />

          {/* Demo mode note */}
          <p className="text-sm text-gray-500 mt-6 text-center">
            Demo mode: This is a frontend-only version using local storage
          </p>
        </div>
      </div>
    </div>
  )
}