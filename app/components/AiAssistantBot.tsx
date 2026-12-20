'use client';

import React, { useState } from 'react';
import { Bot, Sparkles, Send, Loader2 } from 'lucide-react';

interface BotMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export function AiAssistantBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([
    { id: '1', sender: 'ai', text: 'Hello! I am your Discord AI Assistant. Ask me anything or request code snippets!' },
  ]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const query = prompt.trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { id: String(Date.now()), sender: 'user', text: query }]);
    setPrompt('');
    setLoading(true);

    setTimeout(() => {
      let reply = `Here is what I found regarding "${query}": Everything looks optimized and ready for production!`;
      if (query.toLowerCase().includes('code')) {
        reply = '```ts\n// AI generated snippet\nexport const optimizeState = <T>(state: T): T => ({ ...state });\n```';
      }
      setMessages((prev) => [...prev, { id: String(Date.now() + 1), sender: 'ai', text: reply }]);
      setLoading(false);
    }, 800);
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#5865f2] px-4 py-3 text-white shadow-xl hover:bg-[#4752c4] transition-all"
      >
        <Bot className="h-5 w-5" />
        <span className="text-sm font-semibold">AI Assistant</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex h-[450px] w-80 flex-col rounded-xl bg-[#2b2d31] shadow-2xl border border-[#1f2023] overflow-hidden">
      <div className="flex h-12 items-center justify-between bg-[#1e1f22] px-4 text-white">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-[#5865f2]" />
          <span className="font-semibold text-sm">Discord AI Assistant</span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-[#949ba4] hover:text-white"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-[#5865f2] text-white'
                  : 'bg-[#383a40] text-[#dbdee1]'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#949ba4]">
            <Loader2 className="h-3 w-3 animate-spin text-[#5865f2]" />
            AI is thinking...
          </div>
        )}
      </div>

      <form onSubmit={handleAsk} className="border-t border-[#1f2023] p-3 bg-[#2b2d31]">
        <div className="flex items-center gap-2 rounded-lg bg-[#1e1f22] px-3 py-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask AI assistant..."
            className="w-full bg-transparent text-xs text-[#dbdee1] placeholder-[#949ba4] focus:outline-none"
          />
          <button type="submit" className="text-[#949ba4] hover:text-white">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
