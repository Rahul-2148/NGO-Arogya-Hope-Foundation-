import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import type { Role } from '@/models/User'

const PUBLIC_EXACT = new Set(['/'])
const PUBLIC_PREFIXES = ['/login', '/donate', '/api/webhook']

function isPublicPath(pathname: string) {
  if (PUBLIC_EXACT.has(pathname)) return true
  return PUBLIC_PREFIXES.some((path) => pathname.startsWith(path))
}

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (isPublicPath(pathname)) {
    return NextResponse.next()
  }

  if (!pathname.startsWith('/dashboard')) {
    return NextResponse.next()
  }

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

  if (!token) {
    const url = req.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  const role = ((token as { role?: Role }).role || 'USER') as Role

  if (pathname.startsWith('/dashboard/admin') && !['ADMIN', 'SUPER_ADMIN', 'DEVELOPER'].includes(role)) {
    return new NextResponse('Unauthorized', { status: 403 })
  }

  if (
    pathname.startsWith('/dashboard/team') &&
    !['TEAM_MEMBER', 'ADMIN', 'SUPER_ADMIN', 'DEVELOPER'].includes(role)
  ) {
    return new NextResponse('Unauthorized', { status: 403 })
  }

  if (pathname.startsWith('/dashboard/super-admin') && role !== 'SUPER_ADMIN') {
    return new NextResponse('Unauthorized', { status: 403 })
  }

  if (pathname.startsWith('/dashboard/developer') && role !== 'DEVELOPER') {
    return new NextResponse('Unauthorized', { status: 403 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*'],
}
