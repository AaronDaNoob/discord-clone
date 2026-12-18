import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function PATCH(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { avatarUrl, status, customStatus, username } = await req.json()
    const user = await db.user.update({
      where: { id: session.userId },
      data: {
        ...(avatarUrl !== undefined ? { avatarUrl } : {}),
        ...(status ? { status } : {}),
        ...(customStatus !== undefined ? { customStatus } : {}),
        ...(username ? { username } : {})
      },
      select: { id: true, username: true, email: true, avatarUrl: true, status: true, customStatus: true }
    })

    return NextResponse.json({ user })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
