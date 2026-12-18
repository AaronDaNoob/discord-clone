import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { name, type, serverId } = await req.json()
    if (!name || !serverId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const member = await db.serverMember.findUnique({
      where: { userId_serverId: { userId: session.userId, serverId } }
    })
    if (!member || (member.role !== 'ADMIN' && member.role !== 'MODERATOR')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const channel = await db.channel.create({
      data: {
        name,
        type: type || 'TEXT',
        serverId
      }
    })

    return NextResponse.json({ channel })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
