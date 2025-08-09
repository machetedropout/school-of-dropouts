// Input sanitization and XSS protection utilities

import DOMPurify from 'isomorphic-dompurify';

export interface SanitizationOptions {
  allowedTags?: string[];
  allowedAttributes?: Record<string, string[]>;
  stripTags?: boolean;
  maxLength?: number;
}

// Basic HTML sanitization
export const sanitizeHtml = (input: string, options: SanitizationOptions = {}): string => {
  if (!input || typeof input !== 'string') {
    return '';
  }

  const config: any = {
    ALLOWED_TAGS: options.allowedTags || [],
    ALLOWED_ATTR: options.allowedAttributes || {},
    KEEP_CONTENT: !options.stripTags
  };

  let sanitized = DOMPurify.sanitize(input, config) as unknown as string;

  // Apply length limit if specified
  if (options.maxLength && sanitized.length > options.maxLength) {
    sanitized = sanitized.substring(0, options.maxLength);
  }

  return sanitized;
};

// Sanitize plain text (remove all HTML)
export const sanitizeText = (input: string, maxLength?: number): string => {
  if (!input || typeof input !== 'string') {
    return '';
  }

  // Remove all HTML tags
  let sanitized = input.replace(/<[^>]*>/g, '');
  
  // Decode HTML entities
  sanitized = sanitized
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/');

  // Trim whitespace
  sanitized = sanitized.trim();

  // Apply length limit if specified
  if (maxLength && sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }

  return sanitized;
};

// Sanitize email addresses
export const sanitizeEmail = (email: string): string => {
  if (!email || typeof email !== 'string') {
    return '';
  }

  // Remove any HTML tags and trim
  const cleaned = sanitizeText(email).toLowerCase();
  
  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  return emailRegex.test(cleaned) ? cleaned : '';
};

// Sanitize phone numbers
export const sanitizePhone = (phone: string): string => {
  if (!phone || typeof phone !== 'string') {
    return '';
  }

  // Remove all non-digit characters except + at the beginning
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // Ensure + is only at the beginning
  if (cleaned.includes('+')) {
    const parts = cleaned.split('+');
    cleaned = '+' + parts.join('');
  }

  return cleaned;
};

// Sanitize business names and general text fields
export const sanitizeBusinessName = (name: string): string => {
  if (!name || typeof name !== 'string') {
    return '';
  }

  // Allow basic punctuation but remove HTML
  let sanitized = sanitizeText(name);
  
  // Remove potentially dangerous characters
  sanitized = sanitized.replace(/[<>\"']/g, '');
  
  // Limit length
  if (sanitized.length > 100) {
    sanitized = sanitized.substring(0, 100);
  }

  return sanitized.trim();
};

// Sanitize URLs
export const sanitizeUrl = (url: string): string => {
  if (!url || typeof url !== 'string') {
    return '';
  }

  // Remove HTML tags
  let sanitized = sanitizeText(url);
  
  // Only allow http/https URLs
  const urlRegex = /^https?:\/\/.+/i;
  
  if (!urlRegex.test(sanitized)) {
    return '';
  }

  return sanitized;
};

// Sanitize form data object
export const sanitizeFormData = (data: Record<string, any>): Record<string, any> => {
  const sanitized: Record<string, any> = {};

  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      switch (key) {
        case 'email':
          sanitized[key] = sanitizeEmail(value);
          break;
        case 'phone':
          sanitized[key] = sanitizePhone(value);
          break;
        case 'businessName':
        case 'name':
          sanitized[key] = sanitizeBusinessName(value);
          break;
        case 'message':
          sanitized[key] = sanitizeText(value, 2000);
          break;
        case 'url':
        case 'website':
          sanitized[key] = sanitizeUrl(value);
          break;
        default:
          sanitized[key] = sanitizeText(value, 500);
      }
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map(item => 
        typeof item === 'string' ? sanitizeText(item, 100) : item
      );
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
};

// SQL injection prevention (for raw queries - though we should use parameterized queries)
export const escapeSqlString = (input: string): string => {
  if (!input || typeof input !== 'string') {
    return '';
  }

  return input.replace(/'/g, "''").replace(/\\/g, '\\\\');
};

// Prevent NoSQL injection
export const sanitizeNoSqlInput = (input: any): any => {
  if (typeof input === 'string') {
    return sanitizeText(input);
  }
  
  if (typeof input === 'object' && input !== null) {
    // Remove potentially dangerous operators
    const dangerous = ['$where', '$regex', '$ne', '$gt', '$lt', '$gte', '$lte', '$in', '$nin'];
    const sanitized: any = {};
    
    for (const [key, value] of Object.entries(input)) {
      if (!dangerous.includes(key)) {
        sanitized[key] = sanitizeNoSqlInput(value);
      }
    }
    
    return sanitized;
  }
  
  return input;
};

// Content Security Policy helpers
export const generateCSPNonce = (): string => {
  const crypto = require('crypto');
  return crypto.randomBytes(16).toString('base64');
};

export const buildCSPHeader = (nonce?: string): string => {
  const directives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://js.stripe.com https://checkout.stripe.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https://api.stripe.com https://checkout.stripe.com",
    "frame-src https://js.stripe.com https://hooks.stripe.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ];

  if (nonce) {
    directives[1] = `script-src 'self' 'nonce-${nonce}' https://js.stripe.com https://checkout.stripe.com`;
  }

  return directives.join('; ');
};