import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { getAuditLogs } from '@/lib/audit'

export async function GET() {
  try {
    const session = await getSessionUser()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const logs = getAuditLogs()
    return NextResponse.json({ logs })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
