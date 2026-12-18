'use client'

import React, { useState } from 'react'
import { Mic, MicOff, Video, VideoOff, PhoneOff, Users } from 'lucide-react'

interface VoiceChannelProps {
  channelName: string
  onDisconnect: () => void
}

export function VoiceChannel({ channelName, onDisconnect }: VoiceChannelProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(false)

  return (
    <div className="flex-1 flex flex-col h-full bg-[#111214] text-white">
      <div className="h-12 border-b border-[#1f2023] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-[#b5bac1]" />
          <span className="font-semibold">{channelName} / Voice Connected</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-4 p-6 items-center justify-center">
        <div className="bg-[#2b2d31] rounded-xl aspect-video flex flex-col items-center justify-center relative overflow-hidden shadow-lg border border-[#35373c]">
          <div className="w-20 h-20 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl font-bold mb-3 shadow-md">
            You
          </div>
          <span className="text-sm font-medium text-[#dbdee1]">Connected (0ms)</span>
          <div className="absolute bottom-3 left-3 flex space-x-1 items-center bg-black/40 px-2 py-1 rounded-md">
            <span className="w-2 h-2 rounded-full bg-[#23a55a] animate-pulse" />
            <span className="text-xs">Live Audio</span>
          </div>
        </div>

        <div className="bg-[#2b2d31] rounded-xl aspect-video flex flex-col items-center justify-center relative overflow-hidden shadow-lg border border-[#35373c]">
          <div className="w-20 h-20 rounded-full bg-[#23a55a] flex items-center justify-center text-2xl font-bold mb-3 shadow-md">
            Peer
          </div>
          <span className="text-sm font-medium text-[#dbdee1]">Listening…</span>
        </div>
      </div>

      <div className="h-20 bg-[#1e1f22] flex items-center justify-center space-x-4 shrink-0 border-t border-[#2b2d31]">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`p-3 rounded-full ${isMuted ? 'bg-[#f23f43]' : 'bg-[#313338] hover:bg-[#35373c]'} text-white transition`}
        >
          {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        <button
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`p-3 rounded-full ${!isVideoOn ? 'bg-[#f23f43]' : 'bg-[#313338] hover:bg-[#35373c]'} text-white transition`}
        >
          {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
        </button>

        <button
          onClick={onDisconnect}
          className="p-3 rounded-full bg-[#f23f43] hover:bg-[#d83c3f] text-white transition"
        >
          <PhoneOff className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
