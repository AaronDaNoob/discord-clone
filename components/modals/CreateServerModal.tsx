'use client'

import React, { useState } from 'react'
import { X } from 'lucide-react'

interface CreateServerModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (name: string) => void
}

export function CreateServerModal({ isOpen, onClose, onCreate }: CreateServerModalProps) {
  const [name, setName] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onCreate(name)
    setName('')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#313338] w-full max-w-md rounded-lg p-6 shadow-2xl relative text-white">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#b5bac1] hover:text-white">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-2xl font-bold text-center mb-2">Create Your Server</h2>
        <p className="text-[#b5bac1] text-sm text-center mb-6">
          Your server is where you and your friends hang out. Make yours and start talking.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Server Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My awesome server"
              className="w-full bg-[#1e1f22] border border-[#1f2023] rounded p-2.5 text-white focus:outline-none focus:border-[#5865f2]"
              required
            />
          </div>

          <div className="bg-[#2b2d31] -mx-6 -mb-6 p-4 mt-6 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium hover:underline">
              Cancel
            </button>
            <button type="submit" className="bg-[#5865f2] hover:bg-[#4752c4] text-white px-6 py-2 rounded text-sm font-medium">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
