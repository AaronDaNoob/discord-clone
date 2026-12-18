import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const servers = await db.server.findMany({
      where: {
        members: {
          some: { userId: session.userId }
        }
      },
      include: {
        channels: true,
        members: { include: { user: true } }
      }
    })

    return NextResponse.json({ servers })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { name, imageUrl } = await req.json()
    if (!name) return NextResponse.json({ error: 'Missing name' }, { status: 400 })

    const inviteCode = Math.random().toString(36).substring(2, 8)

    const server = await db.server.create({
      data: {
        name,
        imageUrl,
        inviteCode,
        ownerId: session.userId,
        channels: {
          create: [
            { name: 'general', type: 'TEXT' },
            { name: 'voice', type: 'VOICE' }
          ]
        },
        members: {
          create: {
            userId: session.userId,
            role: 'ADMIN'
          }
        }
      },
      include: {
        channels: true,
        members: { include: { user: true } }
      }
    })

    return NextResponse.json({ server })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
