import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function PATCH(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { status, customStatus } = await req.json()
    const user = await db.user.update({
      where: { id: session.userId },
      data: {
        ...(status ? { status } : {}),
        ...(customStatus !== undefined ? { customStatus } : {})
      },
      select: { id: true, username: true, status: true, customStatus: true }
    })

    return NextResponse.json({ user })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
