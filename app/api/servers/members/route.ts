import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function PATCH(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { memberId, role, serverId } = await req.json()
    if (!memberId || !role || !serverId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const requester = await db.serverMember.findUnique({
      where: { userId_serverId: { userId: session.userId, serverId } }
    })
    if (!requester || requester.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const updated = await db.serverMember.update({
      where: { id: memberId },
      data: { role },
      include: { user: true }
    })

    return NextResponse.json({ member: updated })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
