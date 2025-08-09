// Comprehensive test runner for all testing suites

import { generateE2EReport } from './e2e-tests';
import { generatePerformanceReport } from './performance-tests';
import { generateIntegrationReport } from './integration-tests';
import { generateSecurityReport } from '../security/security-tests';

export interface ComprehensiveTestReport {
  timestamp: string;
  overallStatus: 'pass' | 'fail' | 'warning';
  overallScore: number;
  reports: {
    e2e: any;
    performance: any;
    integration: any;
    security: any;
  };
  summary: {
    totalTests: number;
    passedTests: number;
    failedTests: number;
    warningTests: number;
    successRate: number;
  };
  deploymentReadiness: {
    ready: boolean;
    blockers: string[];
    warnings: string[];
    recommendations: string[];
  };
}

// Run all test suites
export const runAllTests = async (): Promise<ComprehensiveTestReport> => {
  console.log('🚀 Starting comprehensive test suite...');

  // Run all test suites in parallel
  const [e2eReport, performanceReport, integrationReport, securityReport] = await Promise.all([
    generateE2EReport(),
    generatePerformanceReport(),
    generateIntegrationReport(),
    generateSecurityReport()
  ]);

  // Calculate overall metrics
  const totalTests = 
    e2eReport.summary.totalJourneys +
    performanceReport.summary.totalPages +
    integrationReport.summary.totalTests +
    securityReport.summary.totalTests;

  const passedTests = 
    e2eReport.summary.passed +
    performanceReport.results.filter((r: any) => r.score >= 80).length +
    integrationReport.summary.passed +
    securityReport.summary.passed;

  const failedTests = totalTests - passedTests;
  const successRate = Math.round((passedTests / totalTests) * 100);

  // Calculate overall score (weighted average)
  const overallScore = Math.round(
    (e2eReport.summary.successRate * 0.3) +
    (performanceReport.summary.averageScore * 0.25) +
    (integrationReport.summary.successRate * 0.3) +
    (securityReport.summary.score * 0.15)
  );

  // Determine deployment readiness
  const deploymentReadiness = assessDeploymentReadiness({
    e2eReport,
    performanceReport,
    integrationReport,
    securityReport,
    overallScore
  });

  // Determine overall status
  let overallStatus: 'pass' | 'fail' | 'warning' = 'pass';
  if (!deploymentReadiness.ready) {
    overallStatus = 'fail';
  } else if (deploymentReadiness.warnings.length > 0 || overallScore < 85) {
    overallStatus = 'warning';
  }

  return {
    timestamp: new Date().toISOString(),
    overallStatus,
    overallScore,
    reports: {
      e2e: e2eReport,
      performance: performanceReport,
      integration: integrationReport,
      security: securityReport
    },
    summary: {
      totalTests,
      passedTests,
      failedTests,
      warningTests: deploymentReadiness.warnings.length,
      successRate
    },
    deploymentReadiness
  };
};

// Assess deployment readiness based on test results
const assessDeploymentReadiness = (reports: any) => {
  const blockers: string[] = [];
  const warnings: string[] = [];
  const recommendations: string[] = [];

  // Critical blockers (must be fixed before deployment)
  if (reports.e2eReport.summary.successRate < 80) {
    blockers.push('E2E test success rate below 80% - critical user journeys failing');
  }

  if (reports.integrationReport.summary.successRate < 90) {
    blockers.push('Integration test success rate below 90% - system components not working together');
  }

  if (reports.securityReport.summary.score < 70) {
    blockers.push('Security score below 70% - critical security vulnerabilities present');
  }

  // Check for specific critical failures
  const failedPaymentTests = reports.integrationReport.results.filter(
    (r: any) => r.category === 'payment' && !r.passed
  );
  if (failedPaymentTests.length > 0) {
    blockers.push('Payment system integration tests failing - revenue impact');
  }

  // Warnings (should be addressed but not deployment blockers)
  if (reports.performanceReport.summary.averageScore < 80) {
    warnings.push('Performance score below 80% - user experience may be impacted');
  }

  if (reports.performanceReport.summary.coreWebVitalsPass.lcp < 80) {
    warnings.push('Largest Contentful Paint failing on multiple pages');
  }

  if (reports.e2eReport.summary.successRate < 100) {
    warnings.push('Some user journeys failing - may impact specific user flows');
  }

  // General recommendations
  recommendations.push(
    'Monitor performance metrics after deployment',
    'Set up error tracking and alerting',
    'Plan regular security audits',
    'Implement continuous testing in CI/CD pipeline',
    'Monitor Core Web Vitals in production',
    'Set up user feedback collection'
  );

  return {
    ready: blockers.length === 0,
    blockers,
    warnings,
    recommendations
  };
};

// Generate deployment checklist
export const generateDeploymentChecklist = (testReport: ComprehensiveTestReport) => {
  const checklist = [
    {
      category: 'Testing',
      items: [
        { task: 'All E2E tests passing', status: testReport.reports.e2e.summary.successRate === 100 ? 'complete' : 'pending' },
        { task: 'Performance score above 80', status: testReport.reports.performance.summary.averageScore >= 80 ? 'complete' : 'pending' },
        { task: 'Integration tests passing', status: testReport.reports.integration.summary.successRate >= 90 ? 'complete' : 'pending' },
        { task: 'Security tests passing', status: testReport.reports.security.summary.score >= 80 ? 'complete' : 'pending' }
      ]
    },
    {
      category: 'Security',
      items: [
        { task: 'SSL/TLS certificate configured', status: 'pending' },
        { task: 'Security headers implemented', status: 'complete' },
        { task: 'Input sanitization active', status: 'complete' },
        { task: 'Rate limiting configured', status: 'complete' },
        { task: 'CSRF protection enabled', status: 'complete' }
      ]
    },
    {
      category: 'Performance',
      items: [
        { task: 'Images optimized and compressed', status: 'pending' },
        { task: 'CDN configured for static assets', status: 'pending' },
        { task: 'Code splitting implemented', status: 'complete' },
        { task: 'Caching strategies in place', status: 'pending' }
      ]
    },
    {
      category: 'Monitoring',
      items: [
        { task: 'Error tracking configured', status: 'pending' },
        { task: 'Performance monitoring setup', status: 'pending' },
        { task: 'Uptime monitoring configured', status: 'pending' },
        { task: 'Log aggregation setup', status: 'pending' }
      ]
    },
    {
      category: 'Business',
      items: [
        { task: 'Payment gateway configured', status: 'complete' },
        { task: 'Email service configured', status: 'complete' },
        { task: 'Contact forms tested', status: 'complete' },
        { task: 'Service pricing verified', status: 'complete' }
      ]
    }
  ];

  return {
    timestamp: new Date().toISOString(),
    overallProgress: calculateChecklistProgress(checklist),
    categories: checklist,
    nextSteps: getNextSteps(checklist, testReport)
  };
};

// Calculate checklist progress
const calculateChecklistProgress = (checklist: any[]) => {
  const totalItems = checklist.reduce((sum, category) => sum + category.items.length, 0);
  const completedItems = checklist.reduce(
    (sum, category) => sum + category.items.filter((item: any) => item.status === 'complete').length,
    0
  );

  return {
    total: totalItems,
    completed: completedItems,
    percentage: Math.round((completedItems / totalItems) * 100)
  };
};

// Get next steps based on checklist and test results
const getNextSteps = (checklist: any[], testReport: ComprehensiveTestReport) => {
  const steps: string[] = [];

  // Address test failures first
  if (testReport.deploymentReadiness.blockers.length > 0) {
    steps.push('🚨 Fix critical test failures before deployment');
    testReport.deploymentReadiness.blockers.forEach(blocker => {
      steps.push(`   - ${blocker}`);
    });
  }

  // Address incomplete checklist items
  const pendingItems = checklist.flatMap(category => 
    category.items.filter((item: any) => item.status === 'pending')
  );

  if (pendingItems.length > 0) {
    steps.push('📋 Complete remaining deployment checklist items');
    pendingItems.slice(0, 5).forEach((item: any) => {
      steps.push(`   - ${item.task}`);
    });
  }

  // Address warnings
  if (testReport.deploymentReadiness.warnings.length > 0) {
    steps.push('⚠️ Address performance and quality warnings');
    testReport.deploymentReadiness.warnings.forEach(warning => {
      steps.push(`   - ${warning}`);
    });
  }

  // Final deployment steps
  if (testReport.deploymentReadiness.ready) {
    steps.push('🚀 Ready for deployment!');
    steps.push('   - Set up production environment');
    steps.push('   - Configure monitoring and alerting');
    steps.push('   - Plan rollback strategy');
    steps.push('   - Schedule deployment window');
  }

  return steps;
};

// Quick test runner for development
export const runQuickTests = async () => {
  console.log('🏃‍♂️ Running quick test suite...');
  
  const integrationReport = await generateIntegrationReport();
  const securityReport = await generateSecurityReport();

  return {
    timestamp: new Date().toISOString(),
    integration: {
      passed: integrationReport.summary.passed,
      total: integrationReport.summary.totalTests,
      successRate: integrationReport.summary.successRate
    },
    security: {
      passed: integrationReport.summary.passed,
      total: securityReport.summary.totalTests,
      score: securityReport.summary.score
    },
    ready: integrationReport.summary.successRate >= 90 && securityReport.summary.score >= 80
  };
};