'use client'

import { createClient } from '@/lib/supabase/client'
import { Menu, MessageCircle, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  user: any
  onMenuClick: () => void
  onChatClick: () => void
}

export function Header({ user, onMenuClick, onChatClick }: HeaderProps) {
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return (
    <header className="border-b border-border bg-background">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">AV</span>
            </div>
            <span className="font-semibold text-foreground">AlgoVisualizer</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onChatClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Toggle chat"
          >
            <MessageCircle className="w-5 h-5 text-foreground" />
          </button>

          <div className="flex items-center gap-2 pl-4 border-l border-border">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
