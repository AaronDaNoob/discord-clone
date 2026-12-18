'use client'

import React, { useState } from 'react'
import { Hash, Volume2, ChevronDown, Plus, Settings, Mic, MicOff, Headphones } from 'lucide-react'

interface Channel {
  id: string
  name: string
  type: string
}

interface Server {
  id: string
  name: string
}

interface User {
  id: string
  username: string
  avatarUrl?: string | null
  status: string
  customStatus?: string | null
}

interface ChannelsSidebarProps {
  server: Server | null
  channels: Channel[]
  activeChannelId: string | null
  onSelectChannel: (id: string) => void
  onOpenCreateChannel: () => void
  currentUser: User | null
  onUpdatePresence: (status: string) => void
}

export function ChannelsSidebar({
  server,
  channels,
  activeChannelId,
  onSelectChannel,
  onOpenCreateChannel,
  currentUser,
  onUpdatePresence
}: ChannelsSidebarProps) {
  const [showPresenceMenu, setShowPresenceMenu] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isDeafened, setIsDeafened] = useState(false)

  const [collapsedText, setCollapsedText] = useState(false)
  const [collapsedVoice, setCollapsedVoice] = useState(false)

  const textChannels = channels.filter(c => c.type === 'TEXT')
  const voiceChannels = channels.filter(c => c.type === 'VOICE')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'bg-[#23a55a]'
      case 'IDLE': return 'bg-[#f0b232]'
      case 'DND': return 'bg-[#f23f43]'
      default: return 'bg-[#80848e]'
    }
  }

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

      {currentUser && (
        <div className="h-[52px] bg-[#232428] px-2 flex items-center justify-between relative">
          <div className="flex items-center space-x-2 p-1 rounded hover:bg-[#35373c] cursor-pointer flex-1 min-w-0" onClick={() => setShowPresenceMenu(!showPresenceMenu)}>
            <div className="relative shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center text-white font-semibold">
                {currentUser.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                ) : (
                  currentUser.username.substring(0, 1).toUpperCase()
                )}
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#232428] ${getStatusColor(currentUser.status)}`} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-white text-sm font-semibold truncate">{currentUser.username}</span>
              <span className="text-[#949ba4] text-xs truncate">{currentUser.customStatus || currentUser.status.toLowerCase()}</span>
            </div>
          </div>

          <div className="flex items-center space-x-0.5 text-[#b5bac1]">
            <button onClick={() => setIsMuted(!isMuted)} className="p-1.5 hover:bg-[#35373c] hover:text-white rounded">
              {isMuted ? <MicOff className="w-4 h-4 text-[#f23f43]" /> : <Mic className="w-4 h-4" />}
            </button>
            <button onClick={() => setIsDeafened(!isDeafened)} className="p-1.5 hover:bg-[#35373c] hover:text-white rounded">
              <Headphones className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:bg-[#35373c] hover:text-white rounded">
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {showPresenceMenu && (
            <div className="absolute bottom-14 left-2 w-48 bg-[#111214] border border-[#1f2023] rounded-lg shadow-xl p-1 z-50 space-y-0.5">
              {['ONLINE', 'IDLE', 'DND', 'OFFLINE'].map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    onUpdatePresence(st)
                    setShowPresenceMenu(false)
                  }}
                  className="w-full flex items-center space-x-2 px-2 py-2 rounded text-sm text-[#dbdee1] hover:bg-[#5865f2] hover:text-white"
                >
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(st)}`} />
                  <span>{st.charAt(0) + st.slice(1).toLowerCase()}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
