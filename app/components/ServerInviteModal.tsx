'use client';

import React, { useState } from 'react';
import { Copy, Check, Link2, Globe, Users, ShieldCheck, X } from 'lucide-react';

interface ServerInviteModalProps {
  serverName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ServerInviteModal({ serverName, isOpen, onClose }: ServerInviteModalProps) {
  const [copied, setCopied] = useState(false);
  const inviteLink = `https://discord.clone/invite/dx94k2s_${serverName.toLowerCase().replace(/\s+/g, '-')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-xl bg-[#313338] text-[#dbdee1] shadow-2xl border border-[#3f4147] overflow-hidden p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Link2 className="h-5 w-5 text-[#5865f2]" /> Invite friends to {serverName}
          </h2>
          <button type="button" onClick={onClose} className="text-[#949ba4] hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-xs text-[#949ba4] mb-4">
          Share this invite link with others to grant them instant access to this server guild.
        </p>

        <div className="space-y-3 mb-6">
          <label className="text-xs font-bold text-[#b5bac1] uppercase tracking-wider block">
            Server Invite Link
          </label>
          <div className="flex items-center gap-2 rounded-lg bg-[#1e1f22] p-2 border border-[#3f4147]">
            <input
              type="text"
              readOnly
              value={inviteLink}
              className="w-full bg-transparent text-sm text-white focus:outline-none px-1"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`flex items-center gap-1.5 rounded px-4 py-2 text-xs font-semibold text-white transition ${
                copied ? 'bg-[#23a55a]' : 'bg-[#5865f2] hover:bg-[#4752c4]'
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#3f4147] pt-4 text-xs text-[#949ba4]">
          <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5" /> Unlimited uses</span>
          <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-[#23a55a]" /> Secure Gateway</span>
        </div>
      </div>
    </div>
  );
}
