'use server'

import { createClientForServer } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import type { Provider } from '@supabase/supabase-js' // Supabase provider type

// Generic function to sign in with any provider
const signInWith =
  (provider: Provider) =>
  async (): Promise<void> => {
    const supabase = await createClientForServer()

    const authCallbackUrl =
      `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/auth/callback`

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: authCallbackUrl,
      },
    })

    if (error) {
      console.error('OAuth Error:', error)
      redirect('/')
    }

    if (data.url) {
      redirect(data.url)
    } else {
      redirect('/')
    }
  }

// Export a preconfigured Google sign-in
const signInWithGoogle = signInWith('google')

// Sign out function
const signOut = async (): Promise<void> => {
  const supabase = await createClientForServer()
  await supabase.auth.signOut()
}

export { signInWithGoogle, signOut }
