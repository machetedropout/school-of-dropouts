// Service data and utilities

import { Service } from '@/types';

export const START_SERVICES: Service[] = [
  {
    id: 'cipa-registration',
    title: 'CIPA Company Registration',
    description: 'Complete company registration with Companies and Intellectual Property Authority',
    category: 'start',
    serviceType: 'legal',
    pricing: {
      basePrice: 2500,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'Name reservation and approval',
      'Memorandum and Articles preparation',
      'CIPA filing and registration',
      'Certificate of Incorporation',
      'Company seal and statutory books'
    ],
    deliverables: [
      'Certificate of Incorporation',
      'Memorandum and Articles of Association',
      'Company seal',
      'Statutory registers'
    ],
    timeline: '5-7 business days',
    requirements: [
      'Proposed company name (3 options)',
      'Directors and shareholders details',
      'Registered office address',
      'Business activity description'
    ],
    isActive: true
  },
  {
    id: 'burs-tax-registration',
    title: 'BURS Tax Registration',
    description: 'Complete tax registration with Botswana Unified Revenue Service',
    category: 'start',
    serviceType: 'tax',
    pricing: {
      basePrice: 1500,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'Income tax registration',
      'VAT registration (if applicable)',
      'PAYE registration',
      'Tax clearance certificate',
      'Ongoing compliance guidance'
    ],
    deliverables: [
      'Tax registration certificate',
      'Tax clearance certificate',
      'VAT certificate (if applicable)',
      'PAYE registration'
    ],
    timeline: '3-5 business days',
    requirements: [
      'Certificate of Incorporation',
      'Business bank account details',
      'Estimated annual turnover',
      'Number of employees'
    ],
    isActive: true
  },
  {
    id: 'trading-license',
    title: 'Trading License',
    description: 'Obtain trading license from relevant local authorities',
    category: 'start',
    serviceType: 'licensing',
    pricing: {
      basePrice: 2000,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'License application preparation',
      'Authority liaison and submission',
      'Compliance verification',
      'License collection',
      'Renewal reminders'
    ],
    deliverables: [
      'Trading license certificate',
      'Compliance documentation',
      'Renewal schedule',
      'Authority contact list'
    ],
    timeline: '7-14 business days',
    requirements: [
      'Business premises details',
      'Business activity description',
      'Certificate of Incorporation',
      'Tax registration certificate'
    ],
    isActive: true
  },
  {
    id: 'ppra-tendering',
    title: 'PPRA Tendering Codes',
    description: 'Register for Public Procurement and Asset Disposal Board tendering',
    category: 'start',
    serviceType: 'licensing',
    pricing: {
      basePrice: 3000,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'PPRA registration',
      'Tendering codes acquisition',
      'Supplier database registration',
      'Tender notification setup',
      'Bid preparation guidance'
    ],
    deliverables: [
      'PPRA registration certificate',
      'Tendering codes',
      'Supplier profile',
      'Tender alert setup'
    ],
    timeline: '10-14 business days',
    requirements: [
      'Company registration documents',
      'Tax clearance certificate',
      'Bank account details',
      'Business capacity statement'
    ],
    isActive: true
  }
];

export const SCALE_SERVICES: Service[] = [
  {
    id: 'digital-marketing-audit',
    title: 'Digital Marketing Audit & Strategy',
    description: 'Comprehensive digital marketing assessment and strategy development',
    category: 'scale',
    serviceType: 'marketing',
    pricing: {
      basePrice: 5000,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'Current marketing assessment',
      'Competitor analysis',
      'Target audience research',
      'Digital strategy roadmap',
      '3-month implementation plan'
    ],
    deliverables: [
      'Marketing audit report',
      'Digital strategy document',
      'Implementation roadmap',
      'Performance metrics framework'
    ],
    timeline: '7-10 business days',
    requirements: [
      'Current marketing materials',
      'Business objectives',
      'Target market information',
      'Budget parameters'
    ],
    isActive: true
  },
  {
    id: 'funding-support',
    title: 'Funding & Business Plan Development',
    description: 'Business plan development and funding application assistance',
    category: 'scale',
    serviceType: 'funding',
    pricing: {
      basePrice: 8000,
      currency: 'BWP',
      billingType: 'one-time'
    },
    features: [
      'Business model analysis',
      'Financial projections',
      'Funding strategy development',
      'Business plan writing',
      'Investor pitch preparation'
    ],
    deliverables: [
      'Complete business plan',
      'Financial projections',
      'Funding strategy document',
      'Investor pitch deck'
    ],
    timeline: '14-21 business days',
    requirements: [
      'Business financial records',
      'Market research data',
      'Funding requirements',
      'Growth objectives'
    ],
    isActive: true
  }
];

export const getServiceById = (id: string): Service | undefined => {
  return [...START_SERVICES, ...SCALE_SERVICES].find(service => service.id === id);
};

export const getServicesByCategory = (category: 'start' | 'scale'): Service[] => {
  return [...START_SERVICES, ...SCALE_SERVICES].filter(service => service.category === category);
};