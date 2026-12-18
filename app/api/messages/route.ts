import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const channelId = searchParams.get('channelId')
    const limit = parseInt(searchParams.get('limit') || '50', 10)
    const cursor = searchParams.get('cursor')

    if (!channelId) return NextResponse.json({ error: 'Missing channelId' }, { status: 400 })

    const messages = await db.message.findMany({
      where: { channelId },
      take: limit,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ messages: messages.reverse() })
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

export async function PATCH(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { messageId, content } = await req.json()
    if (!messageId || !content) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const message = await db.message.findUnique({ where: { id: messageId } })
    if (!message || message.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const updatedMessage = await db.message.update({
      where: { id: messageId },
      data: { content },
      include: { user: true }
    })

    return NextResponse.json({ message: updatedMessage })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const messageId = searchParams.get('messageId')
    if (!messageId) return NextResponse.json({ error: 'Missing messageId' }, { status: 400 })

    const message = await db.message.findUnique({ where: { id: messageId } })
    if (!message || message.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await db.message.delete({ where: { id: messageId } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
