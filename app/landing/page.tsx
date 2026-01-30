import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Zap, Brain, BarChart3 } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">AV</span>
            </div>
            <span className="font-semibold text-lg text-foreground">AlgoVisualizer</span>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost">
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            Master Sorting Algorithms with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Interactive Visualization</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            See algorithms in action. Learn with AI tutoring. Track your progress. Become an expert in computer science fundamentals.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <Link href="/auth/sign-up">
                Start Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="space-y-4 p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Real-time Visualization</h3>
            <p className="text-muted-foreground">
              Watch sorting algorithms step-by-step with beautiful, interactive visualizations
            </p>
          </div>

          <div className="space-y-4 p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">AI Tutoring</h3>
            <p className="text-muted-foreground">
              Get instant explanations and answers to your questions from our AI tutor
            </p>
          </div>

          <div className="space-y-4 p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Progress Tracking</h3>
            <p className="text-muted-foreground">
              Earn achievements and track your learning journey through algorithm mastery
            </p>
          </div>
        </div>
      </section>

      {/* Supported Algorithms */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-bold text-foreground">Learn 4 Essential Algorithms</h2>
          <p className="text-muted-foreground">
            Master the fundamentals of sorting with interactive lessons and visualizations
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            { name: 'Bubble Sort', complexity: 'O(n²)', desc: 'Simple & intuitive' },
            { name: 'Insertion Sort', complexity: 'O(n²)', desc: 'Incremental building' },
            { name: 'Merge Sort', complexity: 'O(n log n)', desc: 'Divide & conquer' },
            { name: 'Quick Sort', complexity: 'O(n log n)', desc: 'Fast & efficient' },
          ].map((algo) => (
            <div key={algo.name} className="p-6 rounded-lg border border-border text-center hover:bg-accent/5 transition-colors">
              <h3 className="font-semibold text-foreground">{algo.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{algo.desc}</p>
              <code className="text-xs font-mono text-primary mt-3 block">{algo.complexity}</code>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Ready to Master Algorithms?</h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of students learning computer science fundamentals through interactive visualization
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/auth/sign-up">
              Start Free Today <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted-foreground text-sm">
          <p>© 2026 AlgoVisualizer. Built with passion for computer science education.</p>
        </div>
      </footer>
    </div>
  )
}
