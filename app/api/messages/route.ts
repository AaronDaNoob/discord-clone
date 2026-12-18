import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const channelId = searchParams.get('channelId')
    if (!channelId) return NextResponse.json({ error: 'Missing channelId' }, { status: 400 })

    const messages = await db.message.findMany({
      where: { channelId },
      include: { user: true },
      orderBy: { createdAt: 'asc' }
    })

    return NextResponse.json({ messages })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { content, channelId, fileUrl } = await req.json()
    if (!content || !channelId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const message = await db.message.create({
      data: {
        content,
        fileUrl,
        channelId,
        userId: session.userId
      },
      include: { user: true }
    })

    return NextResponse.json({ message })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
