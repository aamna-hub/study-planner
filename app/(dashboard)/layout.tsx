'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import { AuthProvider } from '@/lib/auth'
import { StoreProvider } from '@/lib/store'
import { Sidebar } from '@/components/sidebar'

import { Toaster } from 'sonner'
import Script from 'next/script'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const router = useRouter()

  useEffect(() => {

    const loggedIn =
      localStorage.getItem('loggedIn')

    if (!loggedIn) {
      router.push('/login')
    }

  }, [router])

  return (
    <AuthProvider>
      <StoreProvider>

        <div className="min-h-screen bg-background">

          <Sidebar />

          <main className="lg:pl-64">

            <div className="container mx-auto p-4 lg:p-8">
              {children}
            </div>

          </main>

        </div>

        <Toaster />

        {/* IBM Watson Assistant */}
        <Script
          id="watson-assistant"
          strategy="afterInteractive"
        >
          {`
            window.watsonAssistantChatOptions = {
              integrationID: "3f8059b5-4852-4e78-9338-aef715ca8884",
              region: "us-south",
              serviceInstanceID: "6321d290-1d8f-482b-b67c-d1d631d5031c",
              onLoad: async (instance) => {
                await instance.render();
              }
            };

            setTimeout(function () {

              const t =
                document.createElement('script');

              t.src =
                "https://web-chat.global.assistant.watson.appdomain.cloud/versions/" +
                (window.watsonAssistantChatOptions.clientVersion || 'latest') +
                "/WatsonAssistantChatEntry.js";

              document.head.appendChild(t);

            });
          `}
        </Script>

      </StoreProvider>
    </AuthProvider>
  )
}