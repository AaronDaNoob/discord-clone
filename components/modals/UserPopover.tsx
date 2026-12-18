'use client'

import React from 'react'

interface User {
  id: string
  username: string
  email: string
  avatarUrl?: string | null
  status: string
  customStatus?: string | null
}

interface UserPopoverProps {
  user: User
  onClose: () => void
}

export function UserPopover({ user, onClose }: UserPopoverProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'bg-[#23a55a]'
      case 'IDLE': return 'bg-[#f0b232]'
      case 'DND': return 'bg-[#f23f43]'
      default: return 'bg-[#80848e]'
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-[#232428] w-80 rounded-xl overflow-hidden shadow-2xl border border-[#1f2023]" onClick={e => e.stopPropagation()}>
        <div className="h-24 bg-[#5865f2] relative p-4 flex items-end">
          <div className="absolute -bottom-6 left-4 w-20 h-20 rounded-full border-4 border-[#232428] bg-[#5865f2] flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              user.username.substring(0, 1).toUpperCase()
            )}
            <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-4 border-[#232428] ${getStatusColor(user.status)}`} />
          </div>
        </div>

        <div className="pt-8 p-4 bg-[#111214] m-3 rounded-lg">
          <h2 className="text-white text-lg font-bold">{user.username}</h2>
          <p className="text-[#949ba4] text-xs">{user.email}</p>
          {user.customStatus && (
            <p className="text-[#dbdee1] text-sm mt-2">{user.customStatus}</p>
          )}
        </div>

        <div className="p-4 pt-0">
          <button
            onClick={onClose}
            className="w-full bg-[#4e5058] hover:bg-[#6d6f78] text-white py-2 rounded font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
