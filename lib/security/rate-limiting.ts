// Rate limiting utilities for API endpoints

import { NextRequest } from 'next/server';

interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
  keyGenerator?: (request: NextRequest) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory store for rate limiting (in production, use Redis or similar)
const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  const keysToDelete: string[] = [];
  
  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) {
      keysToDelete.push(key);
    }
  });
  
  keysToDelete.forEach(key => rateLimitStore.delete(key));
}, 60000); // Clean up every minute

// Default key generator (IP address)
const defaultKeyGenerator = (request: NextRequest): string => {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
  return `rate_limit:${ip}`;
};

// Create rate limiter
export const createRateLimit = (config: RateLimitConfig) => {
  const {
    windowMs,
    maxRequests,
    keyGenerator = defaultKeyGenerator,
    skipSuccessfulRequests = false,
    skipFailedRequests = false
  } = config;

  return {
    check: (request: NextRequest): { allowed: boolean; remaining: number; resetTime: number } => {
      const key = keyGenerator(request);
      const now = Date.now();
      const resetTime = now + windowMs;

      let entry = rateLimitStore.get(key);

      // Create new entry if doesn't exist or expired
      if (!entry || now > entry.resetTime) {
        entry = {
          count: 0,
          resetTime
        };
        rateLimitStore.set(key, entry);
      }

      // Check if limit exceeded
      const allowed = entry.count < maxRequests;
      const remaining = Math.max(0, maxRequests - entry.count - 1);

      // Increment counter if request should be counted
      if (allowed) {
        entry.count++;
      }

      return {
        allowed,
        remaining,
        resetTime: entry.resetTime
      };
    },

    increment: (request: NextRequest, success: boolean = true): void => {
      if ((success && skipSuccessfulRequests) || (!success && skipFailedRequests)) {
        return;
      }

      const key = keyGenerator(request);
      const entry = rateLimitStore.get(key);
      
      if (entry) {
        entry.count++;
      }
    }
  };
};

// Predefined rate limiters for different endpoints
export const rateLimiters = {
  // General API rate limit
  api: createRateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100
  }),

  // Contact form submissions
  contactForm: createRateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 5,
    keyGenerator: (request) => {
      const forwarded = request.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
      return `contact_form:${ip}`;
    }
  }),

  // Payment attempts
  payment: createRateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 10,
    keyGenerator: (request) => {
      const forwarded = request.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
      return `payment:${ip}`;
    }
  }),

  // Authentication attempts
  auth: createRateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5,
    keyGenerator: (request) => {
      const forwarded = request.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
      return `auth:${ip}`;
    }
  }),

  // File uploads
  upload: createRateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 20,
    keyGenerator: (request) => {
      const forwarded = request.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
      return `upload:${ip}`;
    }
  })
};

// Rate limit middleware function
export const rateLimitMiddleware = (limiter: ReturnType<typeof createRateLimit>) => {
  return (request: NextRequest) => {
    const result = limiter.check(request);
    
    if (!result.allowed) {
      return {
        success: false,
        error: 'Too many requests',
        retryAfter: Math.ceil((result.resetTime - Date.now()) / 1000)
      };
    }

    return {
      success: true,
      remaining: result.remaining,
      resetTime: result.resetTime
    };
  };
};

// Helper to get rate limit headers
export const getRateLimitHeaders = (remaining: number, resetTime: number, limit: number = 100) => {
  return {
    'X-RateLimit-Remaining': remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(resetTime / 1000).toString(),
    'X-RateLimit-Limit': limit.toString()
  };
};