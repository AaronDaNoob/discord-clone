import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const totalUsers = await db.user.count()
    const totalServers = await db.server.count()
    const totalChannels = await db.channel.count()
    const totalMessages = await db.message.count()

    return NextResponse.json({
      metrics: {
        totalUsers,
        totalServers,
        totalChannels,
        totalMessages,
        activeConnections: 1,
        uptimeSeconds: process.uptime()
      }
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
