import { timingSafeEqual } from 'crypto'
import { NextRequest } from 'next/server'

/**
 * Autenticacao das rotas administrativas.
 * O segredo vive apenas em ADMIN_API_TOKEN, nunca no codigo.
 */
export function isAuthorizedAdmin(request: NextRequest): boolean {
  const expected = process.env.ADMIN_API_TOKEN

  if (!expected || expected.length < 16) return false

  const received =
    request.headers.get('x-admin-token') ??
    request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ??
    ''

  if (received.length !== expected.length) return false

  return timingSafeEqual(Buffer.from(received), Buffer.from(expected))
}
