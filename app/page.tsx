import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  BookOpen,
  Calendar,
  MessageSquare,
  BarChart3,
  Sparkles,
  Clock,
  Target,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Calendar,
    title: 'Smart Planner',
    description: 'Organize your study tasks with calendar and list views. Set deadlines and track progress.',
  },
  {
    icon: MessageSquare,
    title: 'AI Assistant',
    description: 'Get personalized study advice and create custom study plans with AI-powered suggestions.',
  },
  {
    icon: BarChart3,
    title: 'Progress Tracking',
    description: 'Visualize your study progress with charts and analytics to stay motivated.',
  },
  {
    icon: Sparkles,
    title: 'Auto-generated Plans',
    description: 'Let AI create optimized daily study schedules based on your deadlines and priorities.',
  },
]

const benefits = [
  'Intelligent task prioritization',
  'Visual progress tracking',
  'AI-powered study recommendations',
  'Calendar and list views',
  'Mobile-responsive design',
  'Easy deadline management',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">StudyAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            AI-Powered Study Planning
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Study Smarter, Not Harder
          </h1>
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto text-pretty">
            Transform your learning with intelligent study planning. Our AI assistant helps you create personalized schedules, track progress, and achieve your academic goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <div className="rounded-xl border border-border/50 bg-card shadow-2xl overflow-hidden max-w-5xl mx-auto">
            <div className="p-4 border-b border-border/50 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="p-6 grid md:grid-cols-3 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">4</p>
                      <p className="text-xs text-muted-foreground">Active Tasks</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">17h</p>
                      <p className="text-xs text-muted-foreground">Study Hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BarChart3 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">68%</p>
                      <p className="text-xs text-muted-foreground">Completion</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground">Everything You Need to Excel</h2>
          <p className="text-muted-foreground mt-2">Powerful features to supercharge your study routine</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/50">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Why Choose StudyAI?</h2>
            <p className="text-muted-foreground mt-4">
              Join thousands of students who have transformed their study habits with our intelligent planning system.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mt-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
            <Link href="/signup" className="inline-block mt-8">
              <Button>
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="relative">
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">AI Study Assistant</p>
                  <p className="text-xs text-muted-foreground">Online</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm text-foreground">How should I prepare for my math exam in 5 days?</p>
                </div>
                <div className="bg-primary/10 rounded-lg p-3 max-w-[80%] ml-auto">
                  <p className="text-sm text-foreground">
                    I recommend focusing on key topics first. Break your study into daily goals: Day 1-2 for algebra, Day 3-4 for calculus...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground">Ready to Transform Your Studies?</h2>
          <p className="text-muted-foreground mt-4">
            Join StudyAI today and start achieving your academic goals with intelligent planning.
          </p>
          <Link href="/signup" className="inline-block mt-8">
            <Button size="lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">StudyAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Smart Study Planner with AI. Built for students, by students.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
