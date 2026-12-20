'use client';

import React, { useState, useEffect } from 'react';
import { Search, Filter, MessageSquare, AtSign, Hash, Calendar, X } from 'lucide-react';

interface MessageSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMessage: (messageId: string) => void;
}

export function MessageSearch({ isOpen, onClose, onSelectMessage }: MessageSearchProps) {
  const [query, setQuery] = useState('');
  const [filterFrom, setFilterFrom] = useState('');
  const [filterIn, setFilterIn] = useState('');
  const [hasAttachment, setHasAttachment] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        // Toggle or open search
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mockResults = [
    { id: 'm1', author: 'Alex Rivera', channel: 'general', text: 'Hey, did you check the WebSocket PR?', date: 'Today at 2:15 PM' },
    { id: 'm2', author: 'Maya Chen', channel: 'announcements', text: 'Updated the 4-column layout tokens.', date: 'Yesterday at 4:50 PM' },
    { id: 'm3', author: 'Sam Patel', channel: 'dsp-chat', text: 'CI build is green!', date: 'Dec 18, 2026' },
  ];

  const results = mockResults.filter((r) => {
    if (query && !r.text.toLowerCase().includes(query.toLowerCase())) return false;
    if (filterFrom && !r.author.toLowerCase().includes(filterFrom.toLowerCase())) return false;
    if (filterIn && !r.channel.toLowerCase().includes(filterIn.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 pt-[12vh]" onClick={onClose}>
      <div
        className="w-full max-w-2xl rounded-xl bg-[#313338] text-[#dbdee1] shadow-2xl border border-[#3f4147] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-[#3f4147] px-4 py-3 gap-3">
          <Search className="h-5 w-5 text-[#949ba4] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search messages (e.g. WebSocket, PR)..."
            className="w-full bg-transparent text-white placeholder-[#949ba4] focus:outline-none text-base"
          />
          <button type="button" onClick={onClose} className="text-[#949ba4] hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#3f4147] bg-[#2b2d31] px-4 py-2 text-xs text-[#949ba4]">
          <span className="flex items-center gap-1 font-semibold"><Filter className="h-3 w-3" /> Filters:</span>
          <div className="flex items-center gap-1 rounded bg-[#383a40] px-2 py-1 text-white">
            <AtSign className="h-3 w-3 text-[#949ba4]" />
            <input
              type="text"
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
              placeholder="from: user"
              className="bg-transparent focus:outline-none w-20 text-xs"
            />
          </div>
          <div className="flex items-center gap-1 rounded bg-[#383a40] px-2 py-1 text-white">
            <Hash className="h-3 w-3 text-[#949ba4]" />
            <input
              type="text"
              value={filterIn}
              onChange={(e) => setFilterIn(e.target.value)}
              placeholder="in: channel"
              className="bg-transparent focus:outline-none w-20 text-xs"
            />
          </div>
          <label className="flex items-center gap-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasAttachment}
              onChange={(e) => setHasAttachment(e.target.checked)}
              className="rounded bg-[#383a40] border-none text-[#5865f2] focus:ring-0"
            />
            <span>has: link/file</span>
          </label>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#949ba4]">No messages match your search criteria.</div>
          ) : (
            results.map((r) => (
              <div
                key={r.id}
                onClick={() => {
                  onSelectMessage(r.id);
                  onClose();
                }}
                className="group rounded-lg bg-[#2b2d31] p-3 hover:bg-[#35373c] cursor-pointer transition-colors border border-transparent hover:border-[#3f4147]"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-sm">{r.author}</span>
                    <span className="flex items-center gap-1 text-xs text-[#949ba4] bg-[#383a40] px-1.5 py-0.5 rounded">
                      <Hash className="h-3 w-3" /> {r.channel}
                    </span>
                  </div>
                  <span className="text-xs text-[#949ba4] flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {r.date}
                  </span>
                </div>
                <p className="text-sm text-[#dbdee1]">{r.text}</p>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#3f4147] bg-[#2b2d31] px-4 py-2.5 text-xs text-[#949ba4]">
          <span>Showing messages matching filters</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
