'use client';

import React, { useState } from 'react';
import { Pin, Trash2, ExternalLink } from 'lucide-react';

interface PinnedMessage {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

interface PinnedMessagesListProps {
  pinnedMessages: PinnedMessage[];
  onUnpin: (id: string) => void;
}

export function PinnedMessagesList({ pinnedMessages, onUnpin }: PinnedMessagesListProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (pinnedMessages.length === 0) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded p-1.5 text-[#949ba4] hover:bg-[#35373c] hover:text-white transition-colors"
        title="Pinned Messages"
      >
        <Pin className="h-5 w-5 fill-current rotate-45" />
        <span className="rounded-full bg-[#5865f2] px-1.5 py-0.2 text-[10px] font-bold text-white">
          {pinnedMessages.length}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-10 z-50 w-96 rounded-xl bg-[#2b2d31] shadow-2xl border border-[#1f2023] p-4">
          <div className="flex items-center justify-between border-b border-[#35373c] pb-3 mb-3">
            <h3 className="font-bold text-white text-sm">Pinned Messages ({pinnedMessages.length})</h3>
            <button type="button" onClick={() => setIsOpen(false)} className="text-[#949ba4] hover:text-white">✕</button>
          </div>

          <div className="max-h-80 overflow-y-auto space-y-3">
            {pinnedMessages.map((msg) => (
              <div key={msg.id} className="rounded-lg bg-[#313338] p-3 border border-[#35373c] flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-white">{msg.author}</span>
                  <button
                    type="button"
                    onClick={() => onUnpin(msg.id)}
                    className="text-[#949ba4] hover:text-red-400 text-xs flex items-center gap-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Unpin
                  </button>
                </div>
                <p className="text-xs text-[#dbdee1]">{msg.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
