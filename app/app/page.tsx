'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ServersSidebar } from '@/components/sidebar/ServersSidebar'
import { ChannelsSidebar } from '@/components/sidebar/ChannelsSidebar'
import { ChatArea } from '@/components/chat/ChatArea'
import { MembersSidebar } from '@/components/sidebar/MembersSidebar'
import { CreateServerModal } from '@/components/modals/CreateServerModal'
import { CreateChannelModal } from '@/components/modals/CreateChannelModal'

interface User {
  id: string
  username: string
  email: string
  displayName?: string | null
  avatarUrl?: string | null
  status: string
}

interface Channel {
  id: string
  name: string
  type: string
  topic?: string | null
}

interface Member {
  id: string
  userId: string
  role: string
  user: User
}

interface Server {
  id: string
  name: string
  iconUrl?: string | null
  channels: Channel[]
  members: Member[]
}

interface Message {
  id: string
  content: string
  createdAt: string
  user: {
    username: string
    avatarUrl?: string | null
  }
}

export default function AppPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [servers, setServers] = useState<Server[]>([])
  const [activeServerId, setActiveServerId] = useState<string | null>(null)
  const [isDirectMessagesActive, setIsDirectMessagesActive] = useState(false)
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [isCreateServerOpen, setIsCreateServerOpen] = useState(false)
  const [isCreateChannelOpen, setIsCreateChannelOpen] = useState(false)
  const [showChannelsMobile, setShowChannelsMobile] = useState(true)
  const [showMembersMobile, setShowMembersMobile] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) router.push('/login')
        return res.json()
      })
      .then(data => {
        if (data.user) setCurrentUser(data.user)
      })

    fetch('/api/servers')
      .then(res => res.json())
      .then(data => {
        if (data.servers && data.servers.length > 0) {
          setServers(data.servers)
          setActiveServerId(data.servers[0].id)
          if (data.servers[0].channels.length > 0) {
            setActiveChannelId(data.servers[0].channels[0].id)
          }
        }
      })
  }, [router])

  useEffect(() => {
    if (!activeChannelId) return
    fetch(`/api/messages?channelId=${activeChannelId}`)
      .then(res => res.json())
      .then(data => {
        if (data.messages) setMessages(data.messages)
      })

    const interval = setInterval(() => {
      fetch(`/api/messages?channelId=${activeChannelId}`)
        .then(res => res.json())
        .then(data => {
          if (data.messages) setMessages(data.messages)
        })
    }, 3000)

    return () => clearInterval(interval)
  }, [activeChannelId])

  const activeServer = servers.find(s => s.id === activeServerId) || null
  const activeChannels = activeServer ? activeServer.channels : []
  const activeChannel = activeChannels.find((c: Channel) => c.id === activeChannelId) || null
  const activeMembers = activeServer ? activeServer.members : []

  const handleSendMessage = async (content: string) => {
    if (!activeChannelId) return
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, channelId: activeChannelId })
    })
    const data = await res.json()
    if (data.message) {
      setMessages(prev => [...prev, data.message])
    }
  }

  const handleCreateServer = async (name: string) => {
    const res = await fetch('/api/servers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    })
    const data = await res.json()
    if (data.server) {
      setServers(prev => [...prev, data.server])
      setActiveServerId(data.server.id)
      setIsDirectMessagesActive(false)
      if (data.server.channels.length > 0) {
        setActiveChannelId(data.server.channels[0].id)
      }
    }
  }

  const handleCreateChannel = async (name: string, type: string) => {
    if (!activeServerId) return
    const res = await fetch('/api/channels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, type, serverId: activeServerId })
    })
    const data = await res.json()
    if (data.channel) {
      setServers(prev => prev.map(s => {
        if (s.id === activeServerId) {
          return { ...s, channels: [...s.channels, data.channel] }
        }
        return s
      }))
      setActiveChannelId(data.channel.id)
    }
  }

  const handleUpdatePresence = async (status: string) => {
    const res = await fetch('/api/users/presence', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
    const data = await res.json()
    if (data.user) {
      setCurrentUser((prev: User | null) => prev ? { ...prev, status: data.user.status } : null)
    }
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#313338]">
      <ServersSidebar
        servers={servers}
        activeServerId={activeServerId}
        onSelectServer={(id) => {
          setActiveServerId(id)
          setIsDirectMessagesActive(false)
          const s = servers.find(srv => srv.id === id)
          if (s && s.channels.length > 0) {
            setActiveChannelId(s.channels[0].id)
          }
        }}
        onOpenCreateServer={() => setIsCreateServerOpen(true)}
        onOpenDirectMessages={() => {
          setIsDirectMessagesActive(true)
          setActiveChannelId(null)
        }}
        isDirectMessagesActive={isDirectMessagesActive}
      />

      <div className={`${showChannelsMobile ? 'flex' : 'hidden md:flex'}`}>
        <ChannelsSidebar
          server={isDirectMessagesActive ? null : activeServer}
          channels={activeChannels}
          activeChannelId={activeChannelId}
          onSelectChannel={(id) => setActiveChannelId(id)}
          onOpenCreateChannel={() => setIsCreateChannelOpen(true)}
          currentUser={currentUser}
          onUpdatePresence={handleUpdatePresence}
        />
      </div>

      <ChatArea
        channel={activeChannel}
        messages={messages}
        onSendMessage={handleSendMessage}
        onToggleMembers={() => setShowMembersMobile(!showMembersMobile)}
        onToggleChannels={() => setShowChannelsMobile(!showChannelsMobile)}
      />

      {!isDirectMessagesActive && activeServer && (
        <div className={`${showMembersMobile ? 'flex' : 'hidden xl:flex'}`}>
          <MembersSidebar members={activeMembers} />
        </div>
      )}

      <CreateServerModal
        isOpen={isCreateServerOpen}
        onClose={() => setIsCreateServerOpen(false)}
        onCreate={handleCreateServer}
      />

      <CreateChannelModal
        isOpen={isCreateChannelOpen}
        onClose={() => setIsCreateChannelOpen(false)}
        onCreate={handleCreateChannel}
      />
    </div>
  )
}
