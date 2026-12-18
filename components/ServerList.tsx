'use client'

import React from 'react'
import { Plus } from 'lucide-react'

interface Server {
  id: string
  name: string
  imageUrl?: string | null
}

interface ServerListProps {
  servers: Server[]
  activeServerId: string | null
  onSelectServer: (id: string) => void
  onOpenCreateServer: () => void
  onOpenDirectMessages: () => void
}

export function ServerList({
  servers,
  activeServerId,
  onSelectServer,
  onOpenCreateServer,
  onOpenDirectMessages
}: ServerListProps) {
  return (
    <div className="w-[72px] bg-[#1e1f22] flex flex-col items-center py-3 space-y-2 shrink-0 h-full select-none z-20">
      <button
        onClick={onOpenDirectMessages}
        className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-[#5865f2] text-white flex items-center justify-center transition-all duration-200 group relative shadow-md"
        title="Direct Messages"
      >
        <span className="font-bold text-lg">D</span>
      </button>

      <div className="w-8 h-[2px] bg-[#35373c] rounded" />

      <div className="flex-1 w-full space-y-2 overflow-y-auto no-scrollbar flex flex-col items-center">
        {servers.map((server) => {
          const isActive = activeServerId === server.id
          return (
            <button
              key={server.id}
              onClick={() => onSelectServer(server.id)}
              className="w-12 h-12 relative group flex items-center justify-center"
            >
              <div
                className={`absolute left-0 w-1 bg-white rounded-r transition-all duration-200 ${
                  isActive ? 'h-10' : 'h-0 group-hover:h-5'
                }`}
              />
              <div
                className={`w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-[#313338] group-hover:bg-[#5865f2] text-white flex items-center justify-center font-semibold overflow-hidden transition-all duration-200 shadow-md ${
                  isActive ? '!rounded-[16px] !bg-[#5865f2]' : ''
                }`}
              >
                {server.imageUrl ? (
                  <img src={server.imageUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  server.name.substring(0, 2).toUpperCase()
                )}
              </div>
            </button>
          )
        })}

        <button
          onClick={onOpenCreateServer}
          className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-[#23a55a] text-[#23a55a] hover:text-white flex items-center justify-center transition-all duration-200 group shadow-md"
          title="Add a Server"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
