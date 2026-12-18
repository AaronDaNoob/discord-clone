'use client'

import React, { useState } from 'react'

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
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'bg-[#23a55a]'
      case 'IDLE': return 'bg-[#f0b232]'
      case 'DND': return 'bg-[#f23f43]'
      default: return 'bg-[#80848e]'
    }
  }

  const admins = members.filter(m => m.role === 'ADMIN' || m.role === 'OWNER')
  const regularMembers = members.filter(m => m.role !== 'ADMIN' && m.role !== 'OWNER')

  return (
    <div className="w-60 bg-[#2b2d31] flex flex-col shrink-0 h-full border-l border-[#1f2023] z-10 p-4 overflow-y-auto no-scrollbar">
      {admins.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xs font-bold text-[#949ba4] uppercase tracking-wider mb-2">
            Administrators — {admins.length}
          </h3>
          <div className="space-y-1">
            {admins.map(member => (
              <div 
                key={member.id} 
                onClick={() => setSelectedMember(member)}
                className="flex items-center space-x-3 px-2 py-1.5 rounded hover:bg-[#35373c] cursor-pointer group"
              >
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
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center space-x-1">
                    <span className="text-[#f23f43] text-sm font-medium truncate">{member.user.username}</span>
                    <span className="bg-[#5865f2] text-white text-[10px] px-1 rounded uppercase font-bold">{member.role}</span>
                  </div>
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
              <div 
                key={member.id} 
                onClick={() => setSelectedMember(member)}
                className="flex items-center space-x-3 px-2 py-1.5 rounded hover:bg-[#35373c] cursor-pointer group"
              >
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
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center space-x-1">
                    <span className="text-[#dbdee1] text-sm font-medium truncate">{member.user.username}</span>
                    <span className="bg-[#4e5058] text-[#dbdee1] text-[10px] px-1 rounded uppercase">{member.role}</span>
                  </div>
                  <span className="text-[#949ba4] text-xs truncate">{member.user.customStatus || member.user.status.toLowerCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setSelectedMember(null)}>
          <div className="bg-[#2b2d31] w-80 rounded-xl p-6 shadow-2xl border border-[#1f2023] space-y-4 text-white" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold">{selectedMember.user.username}</h3>
            <p className="text-sm text-[#949ba4]">Role: <span className="text-white font-semibold uppercase">{selectedMember.role}</span></p>
            <div className="flex space-x-2 pt-2">
              <button 
                onClick={() => { alert(`Kicked ${selectedMember.user.username}`); setSelectedMember(null); }}
                className="flex-1 bg-[#f0b232] hover:bg-[#df9f22] text-black py-2 rounded font-medium transition text-sm"
              >
                Kick
              </button>
              <button 
                onClick={() => { alert(`Banned ${selectedMember.user.username}`); setSelectedMember(null); }}
                className="flex-1 bg-[#f23f43] hover:bg-[#d83c3f] text-white py-2 rounded font-medium transition text-sm"
              >
                Ban
              </button>
            </div>
            <button 
              onClick={() => setSelectedMember(null)}
              className="w-full bg-[#4e5058] hover:bg-[#6d6f78] text-white py-2 rounded font-medium transition text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
