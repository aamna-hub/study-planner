'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const code = searchParams.get('code')

    if (code) {
      localStorage.setItem('loggedIn', 'true')

      const user = {
        name: 'Aamna',
        email: 'aamnak773@gmail.com',
      }

      localStorage.setItem('user', JSON.stringify(user))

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

export default function CallbackPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CallbackContent />
    </Suspense>
  )
}