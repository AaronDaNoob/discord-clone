'use client'

import React, { useState } from 'react'
import { Hash, Volume2, ChevronDown, Plus } from 'lucide-react'

interface Channel {
  id: string
  name: string
  type: string
}

interface Server {
  id: string
  name: string
}

interface ChannelListProps {
  server: Server | null
  channels: Channel[]
  activeChannelId: string | null
  onSelectChannel: (id: string) => void
  onOpenCreateChannel: () => void
}

export function ChannelList({
  server,
  channels,
  activeChannelId,
  onSelectChannel,
  onOpenCreateChannel
}: ChannelListProps) {
  const [collapsedText, setCollapsedText] = useState(false)
  const [collapsedVoice, setCollapsedVoice] = useState(false)

  const textChannels = channels.filter(c => c.type === 'TEXT')
  const voiceChannels = channels.filter(c => c.type === 'VOICE')

  return (
    <div className="w-60 bg-[#2b2d31] flex flex-col shrink-0 h-full border-r border-[#1f2023] z-10">
      <div className="h-12 border-b border-[#1f2023] px-4 flex items-center justify-between font-semibold text-white shadow-sm cursor-pointer hover:bg-[#35373c]">
        <span className="truncate">{server ? server.name : 'Direct Messages'}</span>
        <ChevronDown className="w-5 h-5 text-[#b5bac1]" />
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4 no-scrollbar">
        {server && (
          <div>
            <div 
              onClick={() => setCollapsedText(!collapsedText)}
              className="flex items-center justify-between px-2 mb-1 text-xs font-bold text-[#949ba4] uppercase tracking-wider cursor-pointer hover:text-white"
            >
              <span className="flex items-center gap-1">
                <ChevronDown className={`w-3 h-3 transition-transform ${collapsedText ? '-rotate-90' : ''}`} />
                Text Channels
              </span>
              <button onClick={(e) => { e.stopPropagation(); onOpenCreateChannel(); }} className="hover:text-white">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {!collapsedText && (
              <div className="space-y-[2px]">
                {textChannels.map(channel => {
                  const isActive = activeChannelId === channel.id
                  return (
                    <button
                      key={channel.id}
                      onClick={() => onSelectChannel(channel.id)}
                      className={`w-full flex items-center justify-between px-2 py-[6px] rounded text-[#949ba4] hover:bg-[#35373c] hover:text-[#dbdee1] group ${
                        isActive ? 'bg-[#404249] text-white font-medium' : ''
                      }`}
                    >
                      <div className="flex items-center truncate">
                        <Hash className="w-5 h-5 mr-1.5 text-[#80848e]" />
                        <span className="truncate text-sm">{channel.name}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {server && (
          <div>
            <div 
              onClick={() => setCollapsedVoice(!collapsedVoice)}
              className="flex items-center justify-between px-2 mb-1 text-xs font-bold text-[#949ba4] uppercase tracking-wider cursor-pointer hover:text-white"
            >
              <span className="flex items-center gap-1">
                <ChevronDown className={`w-3 h-3 transition-transform ${collapsedVoice ? '-rotate-90' : ''}`} />
                Voice Channels
              </span>
              <button onClick={(e) => { e.stopPropagation(); onOpenCreateChannel(); }} className="hover:text-white">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {!collapsedVoice && (
              <div className="space-y-[2px]">
                {voiceChannels.map(channel => (
                  <button
                    key={channel.id}
                    onClick={() => onSelectChannel(channel.id)}
                    className="w-full flex items-center px-2 py-[6px] rounded text-[#949ba4] hover:bg-[#35373c] hover:text-[#dbdee1]"
                  >
                    <Volume2 className="w-5 h-5 mr-1.5 text-[#80848e]" />
                    <span className="truncate text-sm">{channel.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
