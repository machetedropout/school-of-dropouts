// Next.js middleware for global security

import { NextRequest, NextResponse } from 'next/server';
import { SECURITY_CONFIG } from './lib/security/config';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add security headers
  if (SECURITY_CONFIG.headers.contentSecurityPolicy.enabled) {
    const csp = Object.entries(SECURITY_CONFIG.headers.contentSecurityPolicy.directives)
      .map(([directive, sources]) => {
        const kebabDirective = directive.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `${kebabDirective} ${sources.join(' ')}`;
      })
      .join('; ');
    
    response.headers.set('Content-Security-Policy', csp);
  }

  if (SECURITY_CONFIG.headers.hsts.enabled) {
    const hsts = `max-age=${SECURITY_CONFIG.headers.hsts.maxAge}${
      SECURITY_CONFIG.headers.hsts.includeSubDomains ? '; includeSubDomains' : ''
    }${SECURITY_CONFIG.headers.hsts.preload ? '; preload' : ''}`;
    
    response.headers.set('Strict-Transport-Security', hsts);
  }

  if (SECURITY_CONFIG.headers.xssProtection.enabled) {
    response.headers.set('X-XSS-Protection', `1; mode=${SECURITY_CONFIG.headers.xssProtection.mode}`);
  }

  if (SECURITY_CONFIG.headers.contentTypeOptions.enabled) {
    response.headers.set('X-Content-Type-Options', 'nosniff');
  }

  if (SECURITY_CONFIG.headers.frameOptions.enabled) {
    response.headers.set('X-Frame-Options', SECURITY_CONFIG.headers.frameOptions.value);
  }

  if (SECURITY_CONFIG.headers.referrerPolicy.enabled) {
    response.headers.set('Referrer-Policy', SECURITY_CONFIG.headers.referrerPolicy.policy);
  }

  // Add additional security headers
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  response.headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  response.headers.set('Cross-Origin-Resource-Policy', 'same-origin');

  return response;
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
};