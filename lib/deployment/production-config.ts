// Production deployment configuration and optimization

export const PRODUCTION_CONFIG = {
  // Environment settings
  environment: 'production',
  nodeEnv: 'production',
  
  // Domain and SSL
  domain: 'schoolofdropouts.com',
  ssl: {
    enabled: true,
    forceHttps: true,
    hstsMaxAge: 31536000, // 1 year
    includeSubdomains: true
  },

  // Performance optimizations
  performance: {
    compression: {
      enabled: true,
      level: 6,
      threshold: 1024 // bytes
    },
    caching: {
      staticAssets: '1y', // 1 year for static assets
      pages: '1h', // 1 hour for pages
      api: '5m' // 5 minutes for API responses
    },
    cdn: {
      enabled: true,
      provider: 'cloudflare', // or 'vercel', 'aws'
      regions: ['africa', 'europe'] // Optimize for Botswana and nearby regions
    }
  },

  // Security settings
  security: {
    headers: {
      contentSecurityPolicy: {
        enabled: true,
        reportOnly: false,
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "https://js.stripe.com", "https://checkout.stripe.com"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: ["'self'", "https://api.stripe.com"],
          frameSrc: ["https://js.stripe.com"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"]
        }
      },
      hsts: {
        enabled: true,
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      }
    },
    rateLimit: {
      enabled: true,
      windowMs: 15 * 60 * 1000, // 15 minutes
      maxRequests: 100,
      skipSuccessfulRequests: false
    }
  },

  // Database settings
  database: {
    connectionPool: {
      min: 2,
      max: 10,
      acquireTimeoutMillis: 30000,
      idleTimeoutMillis: 30000
    },
    ssl: {
      enabled: true,
      rejectUnauthorized: true
    },
    backup: {
      enabled: true,
      schedule: '0 2 * * *', // Daily at 2 AM
      retention: 30 // days
    }
  },

  // Monitoring and logging
  monitoring: {
    errorTracking: {
      enabled: true,
      provider: 'sentry', // or 'bugsnag', 'rollbar'
      sampleRate: 1.0
    },
    performance: {
      enabled: true,
      sampleRate: 0.1, // 10% of requests
      coreWebVitals: true
    },
    uptime: {
      enabled: true,
      interval: 60000, // 1 minute
      timeout: 10000 // 10 seconds
    },
    logging: {
      level: 'info',
      format: 'json',
      destination: 'stdout' // or file path
    }
  },

  // Email service
  email: {
    provider: 'resend', // or 'sendgrid', 'ses'
    fromAddress: 'hello@schoolofdropouts.com',
    replyTo: 'hello@schoolofdropouts.com',
    templates: {
      contactConfirmation: 'contact-confirmation',
      paymentConfirmation: 'payment-confirmation',
      serviceOnboarding: 'service-onboarding'
    }
  },

  // Payment processing
  payments: {
    stripe: {
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
      secretKey: process.env.STRIPE_SECRET_KEY,
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
      currency: 'BWP'
    },
    mobileMoneyProviders: {
      orangeMoney: {
        enabled: true,
        apiKey: process.env.ORANGE_MONEY_API_KEY,
        merchantId: process.env.ORANGE_MONEY_MERCHANT_ID
      },
      myZaka: {
        enabled: true,
        apiKey: process.env.MYZAKA_API_KEY,
        merchantId: process.env.MYZAKA_MERCHANT_ID
      },
      smega: {
        enabled: true,
        apiKey: process.env.SMEGA_API_KEY,
        merchantId: process.env.SMEGA_MERCHANT_ID
      }
    }
  },

  // Analytics
  analytics: {
    googleAnalytics: {
      enabled: true,
      measurementId: process.env.GA_MEASUREMENT_ID
    },
    facebookPixel: {
      enabled: false, // Enable if needed for marketing
      pixelId: process.env.FB_PIXEL_ID
    }
  }
};

// Environment validation
export const validateProductionEnvironment = () => {
  const requiredEnvVars = [
    'DATABASE_URL',
    'STRIPE_SECRET_KEY',
    'STRIPE_PUBLISHABLE_KEY',
    'STRIPE_WEBHOOK_SECRET',
    'EMAIL_API_KEY',
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }

  return true;
};

// Production optimization settings
export const OPTIMIZATION_CONFIG = {
  // Next.js optimizations
  nextjs: {
    swcMinify: true,
    compress: true,
    poweredByHeader: false,
    generateEtags: true,
    httpAgentOptions: {
      keepAlive: true
    }
  },

  // Image optimization
  images: {
    domains: ['schoolofdropouts.com'],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    dangerouslyAllowSVG: false
  },

  // Bundle optimization
  webpack: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all'
        }
      }
    },
    minimize: true,
    usedExports: true,
    sideEffects: false
  }
};

// Health check configuration
export const HEALTH_CHECK_CONFIG = {
  endpoints: [
    {
      path: '/api/health',
      checks: [
        'database',
        'email',
        'payments',
        'external-apis'
      ]
    }
  ],
  timeout: 5000,
  retries: 3
};

// Deployment checklist
export const DEPLOYMENT_CHECKLIST = [
  {
    category: 'Environment',
    tasks: [
      'Environment variables configured',
      'SSL certificate installed',
      'Domain DNS configured',
      'CDN configured and tested'
    ]
  },
  {
    category: 'Database',
    tasks: [
      'Production database created',
      'Database migrations run',
      'Backup strategy configured',
      'Connection pooling configured'
    ]
  },
  {
    category: 'Security',
    tasks: [
      'Security headers configured',
      'Rate limiting enabled',
      'Input sanitization active',
      'CSRF protection enabled',
      'Security scan completed'
    ]
  },
  {
    category: 'Performance',
    tasks: [
      'Static assets optimized',
      'Images compressed and optimized',
      'Code splitting implemented',
      'Caching strategies configured',
      'Core Web Vitals tested'
    ]
  },
  {
    category: 'Monitoring',
    tasks: [
      'Error tracking configured',
      'Performance monitoring setup',
      'Uptime monitoring configured',
      'Log aggregation setup',
      'Alerting rules configured'
    ]
  },
  {
    category: 'Testing',
    tasks: [
      'All tests passing',
      'E2E tests completed',
      'Performance tests passed',
      'Security tests passed',
      'Load testing completed'
    ]
  },
  {
    category: 'Business',
    tasks: [
      'Payment processing tested',
      'Email delivery tested',
      'Contact forms working',
      'Service pricing verified',
      'Legal pages updated'
    ]
  }
];

// Generate deployment report
export const generateDeploymentReport = () => {
  return {
    timestamp: new Date().toISOString(),
    environment: PRODUCTION_CONFIG.environment,
    domain: PRODUCTION_CONFIG.domain,
    checklist: DEPLOYMENT_CHECKLIST,
    configuration: {
      security: PRODUCTION_CONFIG.security,
      performance: PRODUCTION_CONFIG.performance,
      monitoring: PRODUCTION_CONFIG.monitoring
    },
    nextSteps: [
      'Complete all checklist items',
      'Run final test suite',
      'Schedule deployment window',
      'Prepare rollback plan',
      'Monitor deployment closely'
    ]
  };
};