import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host') || ''
  const serviceParts = url.pathname.split('/').filter(Boolean)

  if (
    serviceParts[0] === 'services' &&
    serviceParts.length > 2 &&
    !url.pathname.includes('/guide')
  ) {
    const serviceSlug = serviceParts[serviceParts.length - 1]
    const rewriteUrl = request.nextUrl.clone()
    rewriteUrl.pathname = `/services/${serviceSlug}`
    return NextResponse.rewrite(rewriteUrl)
  }
  
  // Check if we are on the CRM subdomain
  const isCrmSubdomain = hostname.startsWith('crm.')

  // If on CRM subdomain and root path, rewrite to /crm
  if (isCrmSubdomain && url.pathname === '/') {
    return NextResponse.rewrite(new URL('/crm', request.url))
  }

  // Rewrite /login to /papaadmin/login on the subdomain for convenience, or they can just hit /papaadmin/login
  if (isCrmSubdomain && url.pathname === '/login') {
    return NextResponse.rewrite(new URL('/papaadmin/login', request.url))
  }

  // Protect /papaadmin and /crm routes
  if (
    (url.pathname.startsWith('/papaadmin') && url.pathname !== '/papaadmin/login') ||
    (url.pathname.startsWith('/crm') && url.pathname !== '/crm/login') ||
    (isCrmSubdomain && !url.pathname.startsWith('/papaadmin/login'))
  ) {
    const adminToken = request.cookies.get('adminToken')?.value

    if (adminToken !== 'complex-admin-token-super-secure') {
      return NextResponse.redirect(new URL('/papaadmin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
