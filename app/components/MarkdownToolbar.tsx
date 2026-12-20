'use client';

import React, { useState } from 'react';
import { Bold, Italic, Strikethrough, Code, Link, List, Quote, Eye } from 'lucide-react';

interface MarkdownToolbarProps {
  onInsert: (wrapperBefore: string, wrapperAfter: string, defaultText: string) => void;
  isPreviewing: boolean;
  onTogglePreview: () => void;
}

export function MarkdownToolbar({ onInsert, isPreviewing, onTogglePreview }: MarkdownToolbarProps) {
  return (
    <div className="flex items-center justify-between bg-[#2b2d31] px-3 py-1.5 rounded-t-lg border-b border-[#3f4147] text-[#b5bac1]">
      <div className="flex items-center space-x-1">
        <button
          type="button"
          onClick={() => onInsert('**', '**', 'bold text')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onInsert('*', '*', 'italic text')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onInsert('~~', '~~', 'strikethrough')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </button>
        <div className="h-4 w-[1px] bg-[#3f4147] mx-1" />
        <button
          type="button"
          onClick={() => onInsert('`', '`', 'code')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Inline Code"
        >
          <Code className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onInsert('[', '](https://)', 'link label')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Link"
        >
          <Link className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onInsert('> ', '', 'quote')}
          className="p-1.5 hover:bg-[#35373c] hover:text-white rounded transition"
          title="Quote"
        >
          <Quote className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={onTogglePreview}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition ${
          isPreviewing ? 'bg-[#5865f2] text-white' : 'hover:bg-[#35373c] hover:text-white'
        }`}
      >
        <Eye className="h-3.5 w-3.5" />
        <span>{isPreviewing ? 'Edit' : 'Preview'}</span>
      </button>
    </div>
  );
}
