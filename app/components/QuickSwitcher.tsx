'use client';

import React, { useState, useEffect } from 'react';
import { Search, Hash, MessageCircle, X } from 'lucide-react';

interface QuickSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChannel: (channelName: string) => void;
  onSelectDM: (username: string) => void;
}

export function QuickSwitcher({ isOpen, onClose, onSelectChannel, onSelectDM }: QuickSwitcherProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items = [
    { type: 'channel', name: 'general', category: 'TypeScript Devs' },
    { type: 'channel', name: 'announcements', category: 'TypeScript Devs' },
    { type: 'channel', name: 'dsp-chat', category: 'Audio & DSP' },
    { type: 'dm', name: 'Alex Rivera', category: 'Direct Message' },
    { type: 'dm', name: 'Maya Chen', category: 'Direct Message' },
    { type: 'dm', name: 'Sam Patel', category: 'Direct Message' },
  ];

  const filtered = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 pt-[15vh]" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-xl bg-[#313338] text-[#dbdee1] shadow-2xl border border-[#3f4147] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-[#3f4147] px-4 py-3">
          <Search className="h-5 w-5 text-[#949ba4] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where would you like to go?"
            className="w-full bg-transparent text-white placeholder-[#949ba4] focus:outline-none text-base"
          />
          <button type="button" onClick={onClose} className="text-[#949ba4] hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-sm text-[#949ba4]">No results found</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (item.type === 'channel') onSelectChannel(item.name);
                  else onSelectDM(item.name);
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 hover:bg-[#35373c] hover:text-white transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  {item.type === 'channel' ? (
                    <Hash className="h-4 w-4 text-[#80848e]" />
                  ) : (
                    <MessageCircle className="h-4 w-4 text-[#80848e]" />
                  )}
                  <span className="font-medium text-sm">{item.name}</span>
                </div>
                <span className="text-xs text-[#949ba4]">{item.category}</span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#3f4147] bg-[#2b2d31] px-4 py-2.5 text-xs text-[#949ba4]">
          <span>Pro tip: Press <kbd className="rounded bg-[#383a40] px-1.5 py-0.5 text-white">Ctrl + K</kbd> anywhere</span>
          <span>ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
