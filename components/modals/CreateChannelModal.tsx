'use client'

import React, { useState } from 'react'
import { X, Hash, Volume2 } from 'lucide-react'

interface CreateChannelModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (name: string, type: string) => void
}

export function CreateChannelModal({ isOpen, onClose, onCreate }: CreateChannelModalProps) {
  const [name, setName] = useState('')
  const [type, setType] = useState('TEXT')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onCreate(name.toLowerCase().replace(/\s+/g, '-'), type)
    setName('')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#313338] w-full max-w-md rounded-lg p-6 shadow-2xl relative text-white">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#b5bac1] hover:text-white">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold mb-4">Create Channel</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Channel Type</label>
            <div className="space-y-2">
              <div
                onClick={() => setType('TEXT')}
                className={`flex items-center justify-between p-3 rounded bg-[#2b2d31] border cursor-pointer ${
                  type === 'TEXT' ? 'border-[#5865f2]' : 'border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Hash className="w-6 h-6 text-[#80848e]" />
                  <div>
                    <div className="font-semibold text-sm">Text</div>
                    <div className="text-xs text-[#b5bac1]">Post messages, images, opinions</div>
                  </div>
                </div>
              </div>
              <div
                onClick={() => setType('VOICE')}
                className={`flex items-center justify-between p-3 rounded bg-[#2b2d31] border cursor-pointer ${
                  type === 'VOICE' ? 'border-[#5865f2]' : 'border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-6 h-6 text-[#80848e]" />
                  <div>
                    <div className="font-semibold text-sm">Voice</div>
                    <div className="text-xs text-[#b5bac1]">Hang out together with voice, video</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Channel Name</label>
            <div className="relative flex items-center">
              <Hash className="absolute left-3 w-4 h-4 text-[#80848e]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="new-channel"
                className="w-full bg-[#1e1f22] border border-[#1f2023] rounded pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-[#5865f2]"
                required
              />
            </div>
          </div>

          <div className="bg-[#2b2d31] -mx-6 -mb-6 p-4 mt-6 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium hover:underline">
              Cancel
            </button>
            <button type="submit" className="bg-[#5865f2] hover:bg-[#4752c4] text-white px-6 py-2 rounded text-sm font-medium">
              Create Channel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
