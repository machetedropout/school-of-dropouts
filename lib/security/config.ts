// Security configuration for the application

export const SECURITY_CONFIG = {
  // CSRF Protection
  csrf: {
    enabled: true,
    tokenName: 'csrf-token',
    headerName: 'x-csrf-token',
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
      maxAge: 60 * 60 * 24 // 24 hours
    }
  },

  // Rate Limiting
  rateLimit: {
    enabled: true,
    windows: {
      api: { windowMs: 15 * 60 * 1000, maxRequests: 100 }, // 15 minutes, 100 requests
      contactForm: { windowMs: 60 * 60 * 1000, maxRequests: 5 }, // 1 hour, 5 requests
      payment: { windowMs: 60 * 60 * 1000, maxRequests: 10 }, // 1 hour, 10 requests
      auth: { windowMs: 15 * 60 * 1000, maxRequests: 5 } // 15 minutes, 5 requests
    }
  },

  // Input Sanitization
  sanitization: {
    enabled: true,
    maxLengths: {
      name: 100,
      email: 254,
      phone: 20,
      businessName: 100,
      message: 2000,
      url: 2048
    },
    allowedTags: [], // No HTML tags allowed by default
    stripTags: true
  },

  // Security Headers
  headers: {
    contentSecurityPolicy: {
      enabled: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "https://js.stripe.com", "https://checkout.stripe.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "https://api.stripe.com", "https://checkout.stripe.com"],
        frameSrc: ["https://js.stripe.com", "https://hooks.stripe.com"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"]
      }
    },
    hsts: {
      enabled: process.env.NODE_ENV === 'production',
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true
    },
    xssProtection: {
      enabled: true,
      mode: 'block'
    },
    contentTypeOptions: {
      enabled: true
    },
    frameOptions: {
      enabled: true,
      value: 'DENY'
    },
    referrerPolicy: {
      enabled: true,
      policy: 'strict-origin-when-cross-origin'
    }
  },

  // Data Protection
  dataProtection: {
    enabled: true,
    anonymization: {
      enabled: true,
      hashAlgorithm: 'sha256',
      saltLength: 16
    },
    retention: {
      contactForms: 365, // days
      paymentData: 2555, // 7 years
      communications: 1095, // 3 years
      analytics: 730 // 2 years
    },
    encryption: {
      algorithm: 'aes-256-gcm',
      keyLength: 32
    }
  },

  // Cookie Settings
  cookies: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'strict' as const,
    domain: process.env.NODE_ENV === 'production' ? '.schoolofdropouts.com' : undefined
  },

  // SSL/TLS
  ssl: {
    enabled: process.env.NODE_ENV === 'production',
    minVersion: 'TLSv1.2',
    ciphers: [
      'ECDHE-RSA-AES128-GCM-SHA256',
      'ECDHE-RSA-AES256-GCM-SHA384',
      'ECDHE-RSA-AES128-SHA256',
      'ECDHE-RSA-AES256-SHA384'
    ]
  },

  // Monitoring and Logging
  monitoring: {
    enabled: true,
    logSecurityEvents: true,
    alertOnSuspiciousActivity: true,
    maxFailedAttempts: 5,
    lockoutDuration: 15 * 60 * 1000 // 15 minutes
  }
};

// Environment-specific overrides
if (process.env.NODE_ENV === 'development') {
  SECURITY_CONFIG.headers.hsts.enabled = false;
  SECURITY_CONFIG.ssl.enabled = false;
  SECURITY_CONFIG.cookies.secure = false;
}

if (process.env.NODE_ENV === 'test') {
  SECURITY_CONFIG.rateLimit.enabled = false;
  SECURITY_CONFIG.csrf.enabled = false;
}