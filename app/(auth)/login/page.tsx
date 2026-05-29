'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import {
  BookOpen,
  Mail,
  Lock,
  Loader2,
} from 'lucide-react'

export default function LoginPage() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { login, loginWithGoogle, isLoading } = useAuth()

  const router = useRouter()

  // Normal Email Login
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    await login(email, password)

    localStorage.setItem('loggedIn', 'true')

    router.push('/dashboard')
  }

  // Google Login
  const handleGoogleLogin = async () => {
    await loginWithGoogle()

    localStorage.setItem('loggedIn', 'true')

    router.push('/dashboard')
  }

  // IBM App ID Login
  const handleIBMLogin = async () => {

    const clientId =
      process.env.NEXT_PUBLIC_IBM_CLIENT_ID

    const redirectUri =
      encodeURIComponent('http://localhost:3000/callback')

    const ibmUrl =
      `https://au-syd.appid.cloud.ibm.com/oauth/v4/e3a4a216-2d95-4038-bd9d-2f39695933d6/authorization` +
      `?client_id=${clientId}` +
      `&response_type=code` +
      `&redirect_uri=${redirectUri}` +
      `&scope=openid`

    window.location.href = ibmUrl
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">

      <div className="w-full max-w-md">

        <div className="flex items-center justify-center gap-2 mb-8">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>

          <span className="text-2xl font-bold text-foreground">
            StudyAI
          </span>

        </div>

        <Card className="border-border/50 shadow-lg">

          <CardHeader className="text-center">

            <CardTitle className="text-2xl">
              Welcome back
            </CardTitle>

            <CardDescription>
              Sign in to continue your learning journey
            </CardDescription>

          </CardHeader>

          <CardContent className="space-y-4">

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div className="space-y-2">

                <Label htmlFor="email">
                  Email
                </Label>

                <div className="relative">

                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                </div>

              </div>

              <div className="space-y-2">

                <div className="flex items-center justify-between">

                  <Label htmlFor="password">
                    Password
                  </Label>

                  <Link
                    href="/forgot-password"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                </div>

              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >

                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}

              </Button>

            </form>

            <div className="relative">

              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>

              <div className="relative flex justify-center text-xs uppercase">

                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>

              </div>

            </div>

            <div className="grid gap-2">

              <Button
                variant="outline"
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                Google
              </Button>

              <Button
                variant="outline"
                onClick={handleIBMLogin}
                disabled={isLoading}
              >
                IBM App ID
              </Button>

            </div>

          </CardContent>

          <CardFooter className="flex justify-center">

            <p className="text-sm text-muted-foreground">

              {"Don't have an account? "}

              <Link
                href="/signup"
                className="text-primary hover:underline font-medium"
              >
                Sign up
              </Link>

            </p>

          </CardFooter>

        </Card>

      </div>

    </div>
  )
}