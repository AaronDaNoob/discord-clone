'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Hash, Plus, Send, Users, Menu } from 'lucide-react'

interface Message {
  id: string
  content: string
  fileUrl?: string | null
  createdAt: string
  user: {
    username: string
    avatarUrl?: string | null
  }
}

interface Channel {
  id: string
  name: string
}

interface ChatAreaProps {
  channel: Channel | null
  messages: Message[]
  onSendMessage: (content: string) => void
  onToggleMembers: () => void
  onToggleChannels: () => void
}

export function ChatArea({
  channel,
  messages,
  onSendMessage,
  onToggleMembers,
  onToggleChannels
}: ChatAreaProps) {
  const [input, setInput] = useState('')
  const [pinnedIds, setPinnedIds] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const togglePin = (id: string) => {
    setPinnedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    onSendMessage(input)
    setInput('')
  }

  const renderFormattedContent = (content: string) => {
    const parts = content.split(/(\*\*.*?\*\*|`.*?`)/g)
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-white">{part.slice(2, -2)}</strong>
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={i} className="bg-[#2b2d31] px-1 py-0.5 rounded text-xs font-mono text-[#f0b232]">{part.slice(1, -1)}</code>
      }
      return part
    })
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#313338] min-w-0">
      <div className="h-12 border-b border-[#1f2023] px-4 flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center space-x-2">
          <button onClick={onToggleChannels} className="md:hidden text-[#b5bac1] hover:text-white mr-2">
            <Menu className="w-5 h-5" />
          </button>
          <Hash className="w-6 h-6 text-[#80848e]" />
          <span className="font-semibold text-white">{channel ? channel.name : 'Select a channel'}</span>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={onToggleMembers} className="text-[#b5bac1] hover:text-white">
            <Users className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 no-scrollbar">
        {messages.map((msg) => {
          const isPinned = pinnedIds.includes(msg.id)
          return (
            <div key={msg.id} className="flex items-start space-x-4 group relative pr-12">
              <div className="w-10 h-10 rounded-full bg-[#5865f2] flex items-center justify-center text-white font-semibold shrink-0">
                {msg.user.avatarUrl ? (
                  <img src={msg.user.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                ) : (
                  msg.user.username.substring(0, 1).toUpperCase()
                )}
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline space-x-2">
                  <span className="font-semibold text-white text-sm">{msg.user.username}</span>
                  <span className="text-[#949ba4] text-xs">
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {isPinned && <span className="text-xs text-[#f0b232] bg-[#f0b232]/10 px-1.5 py-0.5 rounded">Pinned</span>}
                </div>
                <p className="text-[#dbdee1] text-sm mt-0.5 break-words">{renderFormattedContent(msg.content)}</p>
              </div>
              <div className="absolute right-2 top-0 hidden group-hover:flex items-center space-x-1 bg-[#313338] border border-[#2b2d31] rounded px-1 shadow">
                <button
                  onClick={() => togglePin(msg.id)}
                  className="text-[#b5bac1] hover:text-white p-1 text-xs"
                  title={isPinned ? "Unpin message" : "Pin message"}
                >
                  {isPinned ? "Unpin" : "Pin"}
                </button>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 shrink-0">
        <form onSubmit={handleSubmit} className="bg-[#383a40] rounded-lg px-4 py-2.5 flex items-center space-x-3">
          <button type="button" className="text-[#b5bac1] hover:text-white">
            <Plus className="w-5 h-5 bg-[#4e5058] rounded-full p-0.5 text-white" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={channel ? `Message #${channel.name}` : 'Select a channel first'}
            disabled={!channel}
            className="flex-1 bg-transparent text-[#dbdee1] placeholder-[#80848e] text-sm focus:outline-none"
          />
          <button type="submit" disabled={!channel || !input.trim()} className="text-[#b5bac1] hover:text-white disabled:opacity-50">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}
