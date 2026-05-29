'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import {
  BookOpen,
  LayoutDashboard,
  Calendar,
  MessageSquare,
  User,
  LogOut,
  Settings,
  ChevronLeft,
  Menu,
} from 'lucide-react'

import { useState } from 'react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/planner', label: 'Planner', icon: Calendar },
  { href: '/chatbot', label: 'AI Assistant', icon: MessageSquare },
  { href: '/profile', label: 'Profile', icon: User },
]

export function Sidebar() {

  const pathname = usePathname()

  const { logout } = useAuth()

  const storedUser =
    typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : {}

  const user = {
    name: storedUser.name || 'User',
    email: storedUser.email || 'user@example.com',
  }

  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => {

    localStorage.removeItem('loggedIn')
    localStorage.removeItem('user')

    logout()

    window.location.href = '/login'
  }

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-sidebar border-b border-sidebar-border z-50 flex items-center justify-between px-4">

        <div className="flex items-center gap-2">

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <BookOpen className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>

          <span className="text-lg font-bold text-sidebar-foreground">
            StudyAI
          </span>

        </div>

        <DropdownMenu>

          <DropdownMenuTrigger asChild>

            <Button
              variant="ghost"
              size="icon"
              className="text-sidebar-foreground"
            >
              <Menu className="h-5 w-5" />
            </Button>

          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">

            {navItems.map((item) => (

              <DropdownMenuItem key={item.href} asChild>

                <Link
                  href={item.href}
                  className="flex items-center gap-2"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>

              </DropdownMenuItem>

            ))}

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>

          </DropdownMenuContent>

        </DropdownMenu>

      </div>

      {/* Desktop Sidebar */}
      <div
        className={cn(
          'hidden lg:flex flex-col h-screen bg-sidebar border-r border-sidebar-border fixed left-0 top-0 z-40 transition-all duration-300',
          collapsed ? 'w-[70px]' : 'w-64'
        )}
      >

        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">

          <div className="flex items-center gap-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
              <BookOpen className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>

            {!collapsed && (
              <span className="text-xl font-bold text-sidebar-foreground">
                StudyAI
              </span>
            )}

          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => setCollapsed(!collapsed)}
          >
            <ChevronLeft
              className={cn(
                'h-4 w-4 transition-transform',
                collapsed && 'rotate-180'
              )}
            />
          </Button>

        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">

          {navItems.map((item) => {

            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />

                {!collapsed && (
                  <span>{item.label}</span>
                )}

              </Link>
            )
          })}

        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-sidebar-border">

          <DropdownMenu>

            <DropdownMenuTrigger asChild>

              <button
                className={cn(
                  'flex items-center gap-3 w-full p-2 rounded-lg hover:bg-sidebar-accent transition-colors',
                  collapsed && 'justify-center'
                )}
              >

                <Avatar className="h-9 w-9">

                  <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">

                    {user?.name?.charAt(0).toUpperCase() || 'U'}

                  </AvatarFallback>

                </Avatar>

                {!collapsed && (

                  <div className="flex-1 text-left">

                    <p className="text-sm font-medium text-sidebar-foreground truncate">
                      {user?.name}
                    </p>

                    <p className="text-xs text-sidebar-foreground/60 truncate">
                      {user?.email}
                    </p>

                  </div>

                )}

              </button>

            </DropdownMenuTrigger>

            <DropdownMenuContent
              side="top"
              align={collapsed ? 'center' : 'start'}
              className="w-56"
            >

              <DropdownMenuItem asChild>

                <Link
                  href="/profile"
                  className="flex items-center gap-2"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>

              </DropdownMenuItem>

              <DropdownMenuItem asChild>

                <Link
                  href="/settings"
                  className="flex items-center gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>

              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={handleLogout}
                className="text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>

            </DropdownMenuContent>

          </DropdownMenu>

        </div>

      </div>
    </>
  )
}