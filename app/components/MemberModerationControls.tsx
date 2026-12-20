'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Shield, UserX, Award } from 'lucide-react';

export interface UserRoleBadgeProps {
  role: 'Owner' | 'Admin' | 'Moderator' | 'Member';
}

export function UserRoleBadge({ role }: UserRoleBadgeProps) {
  const getBadgeStyle = () => {
    switch (role) {
      case 'Owner':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Admin':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Moderator':
        return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
      default:
        return 'bg-zinc-700/40 text-zinc-300 border-zinc-600/30';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getBadgeStyle()}`}>
      <Award className="h-3 w-3" />
      {role}
    </span>
  );
}

interface MemberModerationControlsProps {
  memberName: string;
  onMute: () => void;
  onKick: () => void;
}

export function MemberModerationControls({ memberName, onMute, onKick }: MemberModerationControlsProps) {
  const [muted, setMuted] = useState(false);

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => {
          setMuted(!muted);
          onMute();
        }}
        title={muted ? 'Unmute Member' : 'Mute Member'}
        className={`rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors ${
          muted ? 'text-red-400' : ''
        }`}
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={onKick}
        title={`Kick ${memberName}`}
        className="rounded p-1 text-zinc-400 hover:bg-red-500/20 hover:text-red-400 transition-colors"
      >
        <UserX className="h-4 w-4" />
      </button>
    </div>
  );
}
