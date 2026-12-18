'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    })
    const data = await res.json()
    if (!res.ok) {
      setError(data.error || 'Registration failed')
      return
    }
    router.push('/app')
  }

  return (
    <div className="min-h-screen bg-[#313338] flex items-center justify-center">
      <div className="bg-[#1e1f22] w-full max-w-md p-8 rounded-lg shadow-2xl text-white">
        <h2 className="text-2xl font-bold text-center mb-2">Create an account</h2>

        {error && <div className="bg-[#f23f43]/10 border border-[#f23f43] text-[#f23f43] text-sm p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#313338] border border-[#1f2023] rounded p-2.5 text-white focus:outline-none focus:border-[#5865f2]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#313338] border border-[#1f2023] rounded p-2.5 text-white focus:outline-none focus:border-[#5865f2]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#b5bac1] mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#313338] border border-[#1f2023] rounded p-2.5 text-white focus:outline-none focus:border-[#5865f2]"
              required
            />
          </div>

          <button type="submit" className="w-full bg-[#5865f2] hover:bg-[#4752c4] text-white py-2.5 rounded font-medium transition">
            Continue
          </button>

          <p className="text-sm text-[#b5bac1] text-center mt-4">
            Already have an account? <Link href="/login" className="text-[#00a8fc] hover:underline">Log In</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
