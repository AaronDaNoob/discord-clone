import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { inviteCode } = await req.json()
    if (!inviteCode) return NextResponse.json({ error: 'Missing invite code' }, { status: 400 })

    const server = await db.server.findUnique({
      where: { inviteCode }
    })
    if (!server) return NextResponse.json({ error: 'Server not found' }, { status: 404 })

    const existingMember = await db.serverMember.findUnique({
      where: { userId_serverId: { userId: session.userId, serverId: server.id } }
    })

    if (!existingMember) {
      await db.serverMember.create({
        data: {
          userId: session.userId,
          serverId: server.id,
          role: 'MEMBER'
        }
      })
    }

    return NextResponse.json({ serverId: server.id })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
