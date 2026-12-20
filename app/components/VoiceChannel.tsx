'use client';

import React, { useState, useEffect } from 'react';
import { Mic, MicOff, PhoneOff, Video, VideoOff, Volume2, Shield } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  isSpeaking: boolean;
  isMuted: boolean;
  isVideoOn: boolean;
  avatarBg: string;
}

interface VoiceChannelProps {
  channelName?: string;
  onDisconnect?: () => void;
}

export function VoiceChannel({ channelName = 'General Voice', onDisconnect }: VoiceChannelProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);

  // Simulated participants with dynamic speaking states
  const [participants, setParticipants] = useState<Participant[]>([
    { id: 'p1', name: 'You (Host)', isSpeaking: false, isMuted: false, isVideoOn: false, avatarBg: 'bg-[#5865f2]' },
    { id: 'p2', name: 'Alex Rivera', isSpeaking: true, isMuted: false, isVideoOn: true, avatarBg: 'bg-[#23a55a]' },
    { id: 'p3', name: 'Maya Chen', isSpeaking: false, isMuted: true, isVideoOn: false, avatarBg: 'bg-[#f0b232]' },
    { id: 'p4', name: 'Sam Patel', isSpeaking: false, isMuted: false, isVideoOn: false, avatarBg: 'bg-[#f23f43]' },
  ]);

  // Randomize speaking states to simulate live WebRTC audio streams
  useEffect(() => {
    const interval = setInterval(() => {
      setParticipants((prev) =>
        prev.map((p) => {
          if (p.id === 'p1' && isMuted) return { ...p, isSpeaking: false };
          return { ...p, isSpeaking: Math.random() > 0.6 };
        })
      );
    }, 1800);
    return () => clearInterval(interval);
  }, [isMuted]);

  return (
    <div className="flex flex-1 flex-col h-full bg-[#111214] text-white">
      {/* Top Header */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#1f2023] px-4">
        <div className="flex items-center gap-2">
          <Volume2 className="h-5 w-5 text-[#23a55a]" />
          <span className="font-semibold text-sm">{channelName}</span>
          <span className="text-xs text-[#949ba4] px-2 py-0.5 rounded bg-[#2b2d31]">WebRTC Secure • 48kHz Stereo</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#949ba4]">
          <Shield className="h-4 w-4 text-[#23a55a]" />
          <span>Encrypted Voice Session</span>
        </div>
      </header>

      {/* Video / Audio Grid */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-6 items-center justify-center overflow-y-auto">
        {participants.map((p) => {
          const speaking = p.isSpeaking && !p.isMuted;
          return (
            <div
              key={p.id}
              className={`relative flex flex-col items-center justify-center rounded-2xl bg-[#2b2d31] aspect-video border transition-all shadow-xl overflow-hidden ${
                speaking ? 'border-[#23a55a] ring-4 ring-[#23a55a]/30' : 'border-[#35373c]'
              }`}
            >
              {/* Avatar with speaking ring animation */}
              <div className="relative mb-3">
                {speaking && (
                  <div className="absolute -inset-2 rounded-full border-2 border-[#23a55a] animate-ping opacity-75" />
                )}
                <div className={`relative flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md ${p.avatarBg}`}>
                  {p.name.slice(0, 2).toUpperCase()}
                </div>
              </div>

              <div className="flex items-center gap-2 font-medium text-sm text-[#dbdee1]">
                <span>{p.name}</span>
                {p.isMuted && <MicOff className="h-4 w-4 text-[#f23f43]" />}
              </div>

              {/* Status badge */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-1 text-xs text-[#b5bac1]">
                <span className={`h-2 w-2 rounded-full ${speaking ? 'bg-[#23a55a] animate-pulse' : 'bg-[#80848e]'}`} />
                <span>{speaking ? 'Speaking' : p.isMuted ? 'Muted' : 'Connected'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Control Bar */}
      <footer className="flex h-20 shrink-0 items-center justify-center gap-4 bg-[#1e1f22] border-t border-[#2b2d31]">
        <button
          type="button"
          onClick={() => setIsMuted(!isMuted)}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
            isMuted ? 'bg-[#f23f43] text-white' : 'bg-[#313338] text-[#dbdee1] hover:bg-[#35373c]'
          }`}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
            !isVideoOn ? 'bg-[#f23f43] text-white' : 'bg-[#313338] text-[#dbdee1] hover:bg-[#35373c]'
          }`}
          title={isVideoOn ? 'Turn Camera Off' : 'Turn Camera On'}
        >
          {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={() => setIsDeafened(!isDeafened)}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
            isDeafened ? 'bg-[#f23f43] text-white' : 'bg-[#313338] text-[#dbdee1] hover:bg-[#35373c]'
          }`}
          title={isDeafened ? 'Undeafen' : 'Deafen'}
        >
          <Volume2 className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onDisconnect}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f23f43] text-white hover:bg-[#d83c3f] transition-all"
          title="Disconnect"
        >
          <PhoneOff className="h-5 w-5" />
        </button>
      </footer>
    </div>
  );
}
