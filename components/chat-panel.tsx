'use client'

import React from 'react'

import { useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { Button } from '@/components/ui/button'
import { Send, Loader } from 'lucide-react'

interface ChatPanelProps {
  algorithm: string
  user: any
}

export function ChatPanel({ algorithm, user }: ChatPanelProps) {
  const [input, setInput] = useState('')

  const { messages, sendMessage, isLoading, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const message = input
    setInput('')
    await sendMessage({ text: message }, { body: { algorithm, userId: user?.id } })
  }

  // Extract text content from messages
  const getMessageText = (msg: any): string => {
    if (typeof msg.content === 'string') {
      return msg.content
    }
    if (Array.isArray(msg.parts)) {
      return msg.parts
        .filter((p: any) => p.type === 'text')
        .map((p: any) => p.text)
        .join('')
    }
    return ''
  }

  return (
    <div className="h-full flex flex-col overflow-hidden bg-background">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground text-sm">AI Tutor</h3>
        <p className="text-xs text-muted-foreground capitalize">
          {algorithm} Sort Expert
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-4">
            <div className="text-sm mb-2">AI Learning Assistant</div>
            <div className="text-xs">
              Ask me anything about{' '}
              <span className="capitalize font-semibold">{algorithm}</span> Sort!
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm break-words ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              {getMessageText(msg)}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground px-3 py-2 rounded-lg inline-flex items-center gap-2">
              <Loader className="w-3 h-3 animate-spin" />
              <span className="text-xs">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-border p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this algorithm..."
            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isLoading}
            className="shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
