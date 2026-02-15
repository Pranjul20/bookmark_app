'use client'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export default function Navbar({ userEmail }: { userEmail: string | undefined }) {
  const supabase = createClient()
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="bg-white border-b px-4 py-3">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-md text-white text-sm">🔖</div>
          <div>
            <h1 className="font-bold text-slate-900 leading-none">Smart Bookmark</h1>
            <span className="text-xs text-slate-500">{userEmail}</span>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 border px-3 py-1.5 rounded-md hover:bg-slate-50 flex items-center gap-2"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}