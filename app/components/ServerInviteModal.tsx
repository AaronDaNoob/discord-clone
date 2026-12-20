'use client';

import React, { useState } from 'react';
import { UserPlus, Copy, Check, QrCode } from 'lucide-react';

interface ServerInviteModalProps {
  serverName: string;
  onClose: () => void;
}

export function ServerInviteModal({ serverName, onClose }: ServerInviteModalProps) {
  const [copied, setCopied] = useState(false);
  const inviteLink = `https://discord.gg/clone-${Math.random().toString(36).substring(2, 8)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="w-[440px] rounded-xl bg-[#313338] p-6 shadow-2xl border border-[#1f2023]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">Invite friends to {serverName}</h2>
          <button type="button" onClick={onClose} className="text-[#949ba4] hover:text-white">✕</button>
        </div>

        <p className="text-xs text-[#949ba4] mb-3">SEND A DISCORD SERVER INVITE LINK TO A FRIEND</p>

        <div className="flex items-center gap-2 rounded bg-[#1e1f22] p-2 mb-4 border border-[#111214]">
          <input
            type="text"
            readOnly
            value={inviteLink}
            className="w-full bg-transparent text-sm text-[#dbdee1] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleCopy}
            className={`flex items-center gap-1.5 rounded px-4 py-2 text-sm font-medium text-white transition-all ${
              copied ? 'bg-[#23a55a]' : 'bg-[#5865f2] hover:bg-[#4752c4]'
            }`}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <p className="text-[11px] text-[#b5bac1]">
          Your invite link expires in 7 days. Unlimited uses.
        </p>
      </div>
    </div>
  );
}
