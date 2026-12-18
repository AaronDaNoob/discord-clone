'use client'

import React from 'react'

interface Member {
  id: string
  role: string
  user: {
    id: string
    username: string
    avatarUrl?: string | null
    status: string
    customStatus?: string | null
  }
}

interface MembersSidebarProps {
  members: Member[]
}

export function MembersSidebar({ members }: MembersSidebarProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'bg-[#23a55a]'
      case 'IDLE': return 'bg-[#f0b232]'
      case 'DND': return 'bg-[#f23f43]'
      default: return 'bg-[#80848e]'
    }
  }

  const admins = members.filter(m => m.role === 'ADMIN')
  const regularMembers = members.filter(m => m.role !== 'ADMIN')

  return (
    <div className="w-60 bg-[#2b2d31] flex flex-col shrink-0 h-full border-l border-[#1f2023] z-10 p-4 overflow-y-auto no-scrollbar">
      {admins.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xs font-bold text-[#949ba4] uppercase tracking-wider mb-2">
            Administrators — {admins.length}
          </h3>
          <div className="space-y-1">
            {admins.map(member => (
              <div key={member.id} className="flex items-center space-x-3 px-2 py-1.5 rounded hover:bg-[#35373c] cursor-pointer group">
                <div className="relative shrink-0">
                  <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center text-white font-semibold">
                    {member.user.avatarUrl ? (
                      <img src={member.user.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      member.user.username.substring(0, 1).toUpperCase()
                    )}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#2b2d31] ${getStatusColor(member.user.status)}`} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[#f23f43] text-sm font-medium truncate">{member.user.username}</span>
                  <span className="text-[#949ba4] text-xs truncate">{member.user.customStatus || member.user.status.toLowerCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {regularMembers.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-[#949ba4] uppercase tracking-wider mb-2">
            Members — {regularMembers.length}
          </h3>
          <div className="space-y-1">
            {regularMembers.map(member => (
              <div key={member.id} className="flex items-center space-x-3 px-2 py-1.5 rounded hover:bg-[#35373c] cursor-pointer group">
                <div className="relative shrink-0">
                  <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center text-white font-semibold">
                    {member.user.avatarUrl ? (
                      <img src={member.user.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      member.user.username.substring(0, 1).toUpperCase()
                    )}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#2b2d31] ${getStatusColor(member.user.status)}`} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[#dbdee1] text-sm font-medium truncate">{member.user.username}</span>
                  <span className="text-[#949ba4] text-xs truncate">{member.user.customStatus || member.user.status.toLowerCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
