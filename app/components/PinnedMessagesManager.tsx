'use client';

import React from 'react';
import { Pin, Trash2, Hash, MessageCircle, X } from 'lucide-react';

interface PinnedMessage {
  id: string;
  author: string;
  text: string;
  channelName: string;
}

interface PinnedMessagesManagerProps {
  isOpen: boolean;
  onClose: () => void;
  pinnedMessages: PinnedMessage[];
  onUnpin: (id: string) => void;
  onJumpToMessage: (id: string) => void;
}

export function PinnedMessagesManager({
  isOpen,
  onClose,
  pinnedMessages,
  onUnpin,
  onJumpToMessage,
}: PinnedMessagesManagerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-xl bg-[#313338] text-[#dbdee1] shadow-2xl border border-[#3f4147] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#3f4147] px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Pin className="h-5 w-5 text-[#f0b232] rotate-45" /> Pinned Messages ({pinnedMessages.length})
          </h2>
          <button type="button" onClick={onClose} className="text-[#949ba4] hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {pinnedMessages.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#949ba4]">
              No pinned messages in this channel yet. Pin important messages to keep them accessible here!
            </div>
          ) : (
            pinnedMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-lg bg-[#2b2d31] p-3.5 border border-[#3f4147] hover:border-[#5865f2] transition-all flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-xs text-[#949ba4]">
                  <span className="font-semibold text-white">{msg.author}</span>
                  <span className="flex items-center gap-1 bg-[#383a40] px-2 py-0.5 rounded text-[#dbdee1]">
                    <Hash className="h-3 w-3" /> {msg.channelName}
                  </span>
                </div>
                <p className="text-sm text-[#dbdee1]">{msg.text}</p>
                <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#3f4147]/50">
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToMessage(msg.id);
                      onClose();
                    }}
                    className="text-xs text-[#5865f2] hover:underline font-medium"
                  >
                    Jump to message
                  </button>
                  <button
                    type="button"
                    onClick={() => onUnpin(msg.id)}
                    className="flex items-center gap-1 text-xs text-[#f23f43] hover:underline font-medium ml-3"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Unpin
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#3f4147] bg-[#2b2d31] px-6 py-3 text-xs text-[#949ba4] text-right">
          <span>Pinned messages are saved per channel</span>
        </div>
      </div>
    </div>
  );
}
