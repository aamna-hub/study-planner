'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function CallbackPage() {

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {

    const code = searchParams.get('code')

    if (code) {

      // Save login status
      localStorage.setItem('loggedIn', 'true')

      // Save user info
      const user = {
        name: 'Aamna',
        email: 'aamnak773@gmail.com',
      }

      localStorage.setItem(
        'user',
        JSON.stringify(user)
      )

      // Redirect
      router.push('/dashboard')

    } else {

      router.push('/login')

    }

  }, [router, searchParams])

  return (
    <div className="flex items-center justify-center min-h-screen text-xl">
      Logging in...
    </div>
  )
}