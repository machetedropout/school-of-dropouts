// CSRF protection utilities

import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

const CSRF_TOKEN_NAME = 'csrf-token';
const CSRF_HEADER_NAME = 'x-csrf-token';
const TOKEN_LENGTH = 32;

// Generate a secure random token
export const generateCSRFToken = (): string => {
  const crypto = require('crypto');
  return crypto.randomBytes(TOKEN_LENGTH).toString('hex');
};

// Create CSRF token and set cookie
export const createCSRFToken = (): string => {
  const token = generateCSRFToken();
  
  // Set secure cookie
  const cookieStore = cookies();
  cookieStore.set(CSRF_TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24, // 24 hours
    path: '/'
  });

  return token;
};

// Verify CSRF token from request
export const verifyCSRFToken = (request: NextRequest): boolean => {
  try {
    // Get token from cookie
    const cookieToken = request.cookies.get(CSRF_TOKEN_NAME)?.value;
    
    // Get token from header or body
    const headerToken = request.headers.get(CSRF_HEADER_NAME);
    
    if (!cookieToken || !headerToken) {
      return false;
    }

    // Compare tokens (constant-time comparison)
    return constantTimeCompare(cookieToken, headerToken);
  } catch (error) {
    console.error('CSRF token verification error:', error);
    return false;
  }
};

// Constant-time string comparison to prevent timing attacks
const constantTimeCompare = (a: string, b: string): boolean => {
  if (a.length !== b.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
};

// Middleware function for CSRF protection
export const csrfProtection = (request: NextRequest): boolean => {
  // Skip CSRF check for GET, HEAD, OPTIONS requests
  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(request.method)) {
    return true;
  }

  // Verify CSRF token for state-changing requests
  return verifyCSRFToken(request);
};

// Get CSRF token for client-side use
export const getCSRFToken = (): string | null => {
  try {
    const cookieStore = cookies();
    return cookieStore.get(CSRF_TOKEN_NAME)?.value || null;
  } catch (error) {
    console.error('Error getting CSRF token:', error);
    return null;
  }
};

// CSRF token component for forms (returns HTML string)
export const getCSRFTokenInput = (token: string): string => {
  return `<input type="hidden" name="csrf-token" value="${token}" />`;
};

// Hook for client-side CSRF token management
export const useCSRFToken = () => {
  const getToken = (): string | null => {
    if (typeof document === 'undefined') return null;
    
    // Try to get from meta tag first
    const metaTag = document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement;
    if (metaTag) {
      return metaTag.content;
    }

    // Try to get from cookie
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const [name, value] = cookie.trim().split('=');
      if (name === CSRF_TOKEN_NAME) {
        return decodeURIComponent(value);
      }
    }

    return null;
  };

  const addTokenToRequest = (options: RequestInit = {}): RequestInit => {
    const token = getToken();
    if (!token) return options;

    return {
      ...options,
      headers: {
        ...options.headers,
        [CSRF_HEADER_NAME]: token
      }
    };
  };

  return {
    getToken,
    addTokenToRequest
  };
};