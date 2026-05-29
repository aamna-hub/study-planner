'use client'

import { useAuth } from '@/lib/auth'
import { useStore } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { User, Mail, Award, BookOpen, Clock, Target } from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()
  const { tasks, subjects } = useStore()

  const completedTasks = tasks.filter(t => t.status === 'completed').length
  const totalHours = subjects.reduce((sum, s) => sum + s.totalHours, 0)
  const completedHours = subjects.reduce((sum, s) => sum + s.completedHours, 0)

  const achievements = [
    { name: 'First Task', description: 'Created your first study task', earned: tasks.length > 0 },
    { name: 'Study Streak', description: 'Studied for 3 days in a row', earned: completedHours >= 10 },
    { name: 'Subject Master', description: 'Completed a subject', earned: completedTasks > 0 },
    { name: 'Dedicated Learner', description: 'Logged 20+ study hours', earned: completedHours >= 20 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account and view your achievements</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{user?.name || 'User'}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
                </div>
              </div>
              
              <div className="grid gap-4 pt-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        defaultValue={user?.name || ''}
                        className="pl-10"
                        placeholder="Your name"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        defaultValue={user?.email || ''}
                        className="pl-10"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>
                <Button className="w-fit">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          {/* Study Statistics */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Study Statistics</CardTitle>
              <CardDescription>Your learning progress overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{subjects.length}</p>
                    <p className="text-xs text-muted-foreground">Subjects</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{completedTasks}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{completedHours}h</p>
                    <p className="text-xs text-muted-foreground">Study Hours</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <div>
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                Achievements
              </CardTitle>
              <CardDescription>Your learning milestones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    achievement.earned ? 'bg-amber-50 dark:bg-amber-900/10' : 'bg-muted/30 opacity-50'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    achievement.earned ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-muted'
                  }`}>
                    <Award className={`h-5 w-5 ${
                      achievement.earned ? 'text-amber-600' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{achievement.name}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              ))}
              
              <div className="pt-2">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Achievement Progress</span>
                  <span className="font-medium text-foreground">
                    {achievements.filter(a => a.earned).length}/{achievements.length}
                  </span>
                </div>
                <Progress 
                  value={(achievements.filter(a => a.earned).length / achievements.length) * 100} 
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
