'use client'

import React from 'react'
import { Hash, Plus, Compass } from 'lucide-react'

interface Server {
  id: string
  name: string
  imageUrl?: string | null
}

interface ServersSidebarProps {
  servers: Server[]
  activeServerId: string | null
  onSelectServer: (id: string) => void
  onOpenCreateServer: () => void
  onOpenDirectMessages: () => void
  isDirectMessagesActive: boolean
}

export function ServersSidebar({
  servers,
  activeServerId,
  onSelectServer,
  onOpenCreateServer,
  onOpenDirectMessages,
  isDirectMessagesActive
}: ServersSidebarProps) {
  return (
    <div className="w-[72px] bg-[#1e1f22] flex flex-col items-center py-3 space-y-2 shrink-0 z-20">
      <button
        onClick={onOpenDirectMessages}
        className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center bg-[#313338] text-white hover:bg-[#5865f2] relative group ${
          isDirectMessagesActive ? '!rounded-[16px] !bg-[#5865f2]' : ''
        }`}
        title="Direct Messages"
      >
        <div className={`absolute left-0 w-1 bg-white rounded-r transition-all duration-200 ${
          isDirectMessagesActive ? 'h-10' : 'h-0 group-hover:h-5'
        }`} />
        <span className="font-bold text-sm">DC</span>
      </button>

      <div className="w-8 h-[2px] bg-[#35363c] rounded" />

      <div className="flex-1 w-full space-y-2 overflow-y-auto no-scrollbar flex flex-col items-center">
        {servers.map((server) => {
          const isActive = activeServerId === server.id && !isDirectMessagesActive
          return (
            <button
              key={server.id}
              onClick={() => onSelectServer(server.id)}
              className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center bg-[#313338] text-white hover:bg-[#5865f2] relative group ${
                isActive ? '!rounded-[16px] !bg-[#5865f2]' : ''
              }`}
              title={server.name}
            >
              <div className={`absolute left-0 w-1 bg-white rounded-r transition-all duration-200 ${
                isActive ? 'h-10' : 'h-0 group-hover:h-5'
              }`} />
              {server.imageUrl ? (
                <img src={server.imageUrl} alt={server.name} className="w-full h-full rounded-[inherit] object-cover" />
              ) : (
                <span className="font-semibold text-sm">{server.name.substring(0, 2).toUpperCase()}</span>
              )}
            </button>
          )
        })}

        <button
          onClick={onOpenCreateServer}
          className="w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center bg-[#313338] text-[#23a55a] hover:bg-[#23a55a] hover:text-white group"
          title="Add a Server"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
