import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcrypt'
import { signToken } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json()
    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const existing = await db.user.findFirst({
      where: { OR: [{ username }, { email }] }
    })
    if (existing) {
      return NextResponse.json({ error: 'Username or email already taken' }, { status: 400 })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const inviteCode = Math.random().toString(36).substring(2, 8)

    const user = await db.user.create({
      data: {
        username,
        email,
        passwordHash,
        status: 'ONLINE'
      }
    })

    const defaultServer = await db.server.create({
      data: {
        name: `${username}'s Server`,
        inviteCode,
        ownerId: user.id,
        channels: {
          create: [
            { name: 'general', type: 'TEXT' },
            { name: 'voice', type: 'VOICE' }
          ]
        },
        members: {
          create: {
            userId: user.id,
            role: 'ADMIN'
          }
        }
      }
    })

    const token = signToken({ userId: user.id, username: user.username })
    const res = NextResponse.json({ user, serverId: defaultServer.id })
    res.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7
    })
    return res
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
