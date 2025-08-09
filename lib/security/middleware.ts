// Security middleware for Next.js API routes

import { NextRequest, NextResponse } from 'next/server';
import { csrfProtection } from './csrf-protection';
// import { rateLimiters, getRateLimitHeaders } from './rate-limiting';
import { sanitizeFormData } from './input-sanitization';

export interface SecurityConfig {
  enableCSRF?: boolean;
  enableRateLimit?: boolean;
  rateLimiter?: 'api' | 'contactForm' | 'payment' | 'auth';
  enableSanitization?: boolean;
  customHeaders?: Record<string, string>;
}

// Security headers
const getSecurityHeaders = (customHeaders: Record<string, string> = {}) => {
  const defaultHeaders = {
    // Prevent XSS attacks
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    
    // HTTPS enforcement
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    
    // Referrer policy
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    
    // Permissions policy
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    
    // Content Security Policy (basic)
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.stripe.com; frame-src https://js.stripe.com; object-src 'none';"
  };

  return { ...defaultHeaders, ...customHeaders };
};

// Main security middleware
export const withSecurity = (
  handler: (request: NextRequest) => Promise<NextResponse> | NextResponse,
  config: SecurityConfig = {}
) => {
  return async (request: NextRequest): Promise<NextResponse> => {
    const {
      enableCSRF = true,
      enableRateLimit = true,
      rateLimiter = 'api',
      enableSanitization = true,
      customHeaders = {}
    } = config;

    try {
      // Rate limiting (temporarily disabled)
      // if (enableRateLimit) {
      //   const limiter = rateLimiters[rateLimiter];
      //   const rateLimitResult = limiter.check(request);

      //   if (!rateLimitResult.allowed) {
      //     const headers = getRateLimitHeaders(
      //       rateLimitResult.remaining,
      //       rateLimitResult.resetTime
      //     );

      //     return NextResponse.json(
      //       { error: 'Too many requests', retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000) },
      //       { 
      //         status: 429,
      //         headers: {
      //           ...getSecurityHeaders(customHeaders),
      //           ...headers
      //         }
      //       }
      //     );
      //   }
      // }

      // CSRF protection
      if (enableCSRF && !csrfProtection(request)) {
        return NextResponse.json(
          { error: 'Invalid CSRF token' },
          { 
            status: 403,
            headers: getSecurityHeaders(customHeaders)
          }
        );
      }

      // Input sanitization for POST/PUT requests
      if (enableSanitization && ['POST', 'PUT', 'PATCH'].includes(request.method)) {
        try {
          const body = await request.json();
          const sanitizedBody = sanitizeFormData(body);
          
          // Create new request with sanitized body
          const sanitizedRequest = new NextRequest(request.url, {
            method: request.method,
            headers: request.headers,
            body: JSON.stringify(sanitizedBody)
          });

          // Call the handler with sanitized request
          const response = await handler(sanitizedRequest);
          
          // Add security headers to response
          const securityHeaders = getSecurityHeaders(customHeaders);
          Object.entries(securityHeaders).forEach(([key, value]) => {
            response.headers.set(key, value);
          });

          return response;
        } catch (error) {
          // If body parsing fails, continue with original request
          console.warn('Failed to parse request body for sanitization:', error);
        }
      }

      // Call the handler
      const response = await handler(request);
      
      // Add security headers to response
      const securityHeaders = getSecurityHeaders(customHeaders);
      Object.entries(securityHeaders).forEach(([key, value]) => {
        response.headers.set(key, value);
      });

      return response;

    } catch (error) {
      console.error('Security middleware error:', error);
      
      return NextResponse.json(
        { error: 'Internal server error' },
        { 
          status: 500,
          headers: getSecurityHeaders(customHeaders)
        }
      );
    }
  };
};

// Specific middleware for different endpoint types
export const withContactSecurity = (handler: (request: NextRequest) => Promise<NextResponse> | NextResponse) => {
  return withSecurity(handler, {
    enableCSRF: true,
    enableRateLimit: true,
    rateLimiter: 'contactForm',
    enableSanitization: true
  });
};

export const withPaymentSecurity = (handler: (request: NextRequest) => Promise<NextResponse> | NextResponse) => {
  return withSecurity(handler, {
    enableCSRF: true,
    enableRateLimit: true,
    rateLimiter: 'payment',
    enableSanitization: true,
    customHeaders: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    }
  });
};

export const withAuthSecurity = (handler: (request: NextRequest) => Promise<NextResponse> | NextResponse) => {
  return withSecurity(handler, {
    enableCSRF: true,
    enableRateLimit: true,
    rateLimiter: 'auth',
    enableSanitization: true,
    customHeaders: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    }
  });
};