import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import LoginButton from '@/components/LoginButton'

export default async function LoginPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full mx-4">
        <div className="flex flex-col items-center">
          {/* Icon */}
          <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center mb-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
              />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Smart Bookmark
          </h1>
          <p className="text-xl md:text-2xl text-gray-600">
            Save and organize your favorite links
          </p>

          {/* Login Button */}
          <LoginButton />

      
        </div>
      </div>
    </div>
  )
}