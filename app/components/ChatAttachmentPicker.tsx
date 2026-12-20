'use client';

import React, { useState } from 'react';
import { Smile, Image as ImageIcon, Gift, Sparkles } from 'lucide-react';

interface ChatAttachmentPickerProps {
  onSelectEmoji: (emoji: string) => void;
  onAttachFile: () => void;
}

export function ChatAttachmentPicker({ onSelectEmoji, onAttachFile }: ChatAttachmentPickerProps) {
  const [showEmojis, setShowEmojis] = useState(false);
  const emojis = ['😀', '😂', '🔥', '👍', '🎉', '❤️', '🚀', '👀', '💯', '💩'];

  return (
    <div className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={onAttachFile}
        title="Upload Attachment"
        className="text-[#949ba4] hover:text-white transition-colors"
      >
        <ImageIcon className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => setShowEmojis(!showEmojis)}
        title="Add Emoji"
        className="text-[#949ba4] hover:text-white transition-colors"
      >
        <Smile className="h-5 w-5" />
      </button>

      {showEmojis && (
        <div className="absolute bottom-10 left-0 z-50 grid grid-cols-5 gap-2 rounded-lg bg-[#2b2d31] p-3 shadow-2xl border border-[#1f2023]">
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                onSelectEmoji(emoji);
                setShowEmojis(false);
              }}
              className="flex h-8 w-8 items-center justify-center rounded hover:bg-[#35373c] text-lg"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
