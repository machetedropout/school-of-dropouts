// Performance testing and Core Web Vitals optimization

export interface PerformanceMetrics {
  url: string;
  timestamp: number;
  metrics: {
    // Core Web Vitals
    lcp: number; // Largest Contentful Paint
    fid: number; // First Input Delay
    cls: number; // Cumulative Layout Shift
    
    // Other important metrics
    fcp: number; // First Contentful Paint
    ttfb: number; // Time to First Byte
    loadTime: number; // Total load time
    domContentLoaded: number;
    
    // Resource metrics
    totalResources: number;
    totalSize: number; // in bytes
    imageSize: number;
    jsSize: number;
    cssSize: number;
  };
  score: number; // Overall performance score (0-100)
  recommendations: string[];
}

export interface PerformanceTest {
  name: string;
  url: string;
  test: () => Promise<PerformanceMetrics>;
}

// Mock performance measurement (in production, use real browser APIs)
const mockPerformanceEntry = (name: string, duration: number) => ({
  name,
  duration,
  startTime: Date.now() - duration,
  entryType: 'measure'
});

// Simulate Core Web Vitals measurement
const measureCoreWebVitals = async (url: string): Promise<PerformanceMetrics['metrics']> => {
  // Mock measurements - in production, use real browser APIs
  return {
    lcp: Math.random() * 2500 + 1000, // Target: < 2.5s
    fid: Math.random() * 100 + 50,    // Target: < 100ms
    cls: Math.random() * 0.1,         // Target: < 0.1
    fcp: Math.random() * 1800 + 800,  // Target: < 1.8s
    ttfb: Math.random() * 600 + 200,  // Target: < 600ms
    loadTime: Math.random() * 3000 + 2000,
    domContentLoaded: Math.random() * 2000 + 1000,
    totalResources: Math.floor(Math.random() * 50) + 20,
    totalSize: Math.floor(Math.random() * 2000000) + 500000, // bytes
    imageSize: Math.floor(Math.random() * 1000000) + 200000,
    jsSize: Math.floor(Math.random() * 500000) + 100000,
    cssSize: Math.floor(Math.random() * 100000) + 20000
  };
};

// Calculate performance score based on metrics
const calculatePerformanceScore = (metrics: PerformanceMetrics['metrics']): number => {
  let score = 100;

  // LCP scoring (0-40 points)
  if (metrics.lcp > 4000) score -= 40;
  else if (metrics.lcp > 2500) score -= 20;
  else if (metrics.lcp > 1200) score -= 10;

  // FID scoring (0-30 points)
  if (metrics.fid > 300) score -= 30;
  else if (metrics.fid > 100) score -= 15;
  else if (metrics.fid > 50) score -= 5;

  // CLS scoring (0-30 points)
  if (metrics.cls > 0.25) score -= 30;
  else if (metrics.cls > 0.1) score -= 15;
  else if (metrics.cls > 0.05) score -= 5;

  return Math.max(0, score);
};

// Generate performance recommendations
const generateRecommendations = (metrics: PerformanceMetrics['metrics']): string[] => {
  const recommendations: string[] = [];

  if (metrics.lcp > 2500) {
    recommendations.push('Optimize Largest Contentful Paint: compress images, use CDN, optimize server response time');
  }

  if (metrics.fid > 100) {
    recommendations.push('Reduce First Input Delay: minimize JavaScript execution time, use code splitting');
  }

  if (metrics.cls > 0.1) {
    recommendations.push('Improve Cumulative Layout Shift: set image dimensions, avoid dynamic content insertion');
  }

  if (metrics.ttfb > 600) {
    recommendations.push('Optimize Time to First Byte: improve server performance, use caching');
  }

  if (metrics.totalSize > 1500000) {
    recommendations.push('Reduce total page size: compress assets, optimize images, minify code');
  }

  if (metrics.imageSize > 800000) {
    recommendations.push('Optimize images: use modern formats (WebP, AVIF), implement lazy loading');
  }

  if (metrics.jsSize > 300000) {
    recommendations.push('Reduce JavaScript bundle size: use code splitting, tree shaking, remove unused code');
  }

  if (recommendations.length === 0) {
    recommendations.push('Performance is good! Continue monitoring and optimizing.');
  }

  return recommendations;
};

// Performance tests for key pages
export const PERFORMANCE_TESTS: PerformanceTest[] = [
  {
    name: 'Homepage Performance',
    url: '/',
    test: async () => {
      const metrics = await measureCoreWebVitals('/');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  },
  {
    name: 'Start Services Page Performance',
    url: '/start',
    test: async () => {
      const metrics = await measureCoreWebVitals('/start');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/start',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  },
  {
    name: 'Scale Services Page Performance',
    url: '/scale',
    test: async () => {
      const metrics = await measureCoreWebVitals('/scale');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/scale',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  },
  {
    name: 'Resources Page Performance',
    url: '/resources',
    test: async () => {
      const metrics = await measureCoreWebVitals('/resources');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/resources',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  },
  {
    name: 'Contact Page Performance',
    url: '/contact',
    test: async () => {
      const metrics = await measureCoreWebVitals('/contact');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/contact',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  },
  {
    name: 'Checkout Page Performance',
    url: '/checkout/cipa-registration',
    test: async () => {
      const metrics = await measureCoreWebVitals('/checkout/cipa-registration');
      const score = calculatePerformanceScore(metrics);
      const recommendations = generateRecommendations(metrics);

      return {
        url: '/checkout/cipa-registration',
        timestamp: Date.now(),
        metrics,
        score,
        recommendations
      };
    }
  }
];

// Run all performance tests
export const runPerformanceTests = async (): Promise<PerformanceMetrics[]> => {
  const results: PerformanceMetrics[] = [];

  for (const test of PERFORMANCE_TESTS) {
    try {
      const result = await test.test();
      results.push(result);
    } catch (error) {
      console.error(`Performance test failed for ${test.url}:`, error);
      // Add failed test result
      results.push({
        url: test.url,
        timestamp: Date.now(),
        metrics: {
          lcp: 0, fid: 0, cls: 0, fcp: 0, ttfb: 0,
          loadTime: 0, domContentLoaded: 0,
          totalResources: 0, totalSize: 0,
          imageSize: 0, jsSize: 0, cssSize: 0
        },
        score: 0,
        recommendations: ['Performance test failed - check page accessibility and functionality']
      });
    }
  }

  return results;
};

// Generate performance report
export const generatePerformanceReport = async () => {
  const results = await runPerformanceTests();
  const averageScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;
  
  const coreWebVitalsStatus = {
    lcp: results.filter(r => r.metrics.lcp <= 2500).length / results.length,
    fid: results.filter(r => r.metrics.fid <= 100).length / results.length,
    cls: results.filter(r => r.metrics.cls <= 0.1).length / results.length
  };

  return {
    timestamp: new Date().toISOString(),
    summary: {
      totalPages: results.length,
      averageScore: Math.round(averageScore),
      coreWebVitalsPass: {
        lcp: Math.round(coreWebVitalsStatus.lcp * 100),
        fid: Math.round(coreWebVitalsStatus.fid * 100),
        cls: Math.round(coreWebVitalsStatus.cls * 100)
      },
      overallGrade: averageScore >= 90 ? 'A' : averageScore >= 80 ? 'B' : averageScore >= 70 ? 'C' : averageScore >= 60 ? 'D' : 'F'
    },
    results,
    recommendations: Array.from(new Set(results.flatMap(r => r.recommendations))),
    optimizationPriorities: [
      'Optimize images and use modern formats',
      'Implement code splitting and lazy loading',
      'Minimize and compress JavaScript and CSS',
      'Use CDN for static assets',
      'Optimize server response times',
      'Implement proper caching strategies'
    ]
  };
};

// Mobile performance testing
export const runMobilePerformanceTest = async (url: string): Promise<PerformanceMetrics> => {
  // Simulate mobile performance (typically slower)
  const metrics = await measureCoreWebVitals(url);
  
  // Adjust metrics for mobile (typically 20-30% slower)
  const mobileMetrics = {
    ...metrics,
    lcp: metrics.lcp * 1.3,
    fid: metrics.fid * 1.2,
    ttfb: metrics.ttfb * 1.4,
    loadTime: metrics.loadTime * 1.3
  };

  const score = calculatePerformanceScore(mobileMetrics);
  const recommendations = [
    ...generateRecommendations(mobileMetrics),
    'Optimize for mobile: reduce image sizes, minimize JavaScript',
    'Use responsive images with appropriate sizes',
    'Implement touch-friendly interface elements'
  ];

  return {
    url: `${url} (mobile)`,
    timestamp: Date.now(),
    metrics: mobileMetrics,
    score,
    recommendations
  };
};