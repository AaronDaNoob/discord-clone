export interface AuditLogEntry {
  userId: string
  action: string
  target: string
  timestamp: string
}

const auditLogs: AuditLogEntry[] = []

export function logAuditAction(userId: string, action: string, target: string) {
  auditLogs.push({
    userId,
    action,
    target,
    timestamp: new Date().toISOString()
  })
}

export function getAuditLogs(): AuditLogEntry[] {
  return auditLogs
}
