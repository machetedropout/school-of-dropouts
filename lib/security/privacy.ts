// Privacy and data protection utilities

export interface DataRetentionPolicy {
  category: string;
  retentionPeriod: number; // in days
  description: string;
}

export interface PersonalDataField {
  field: string;
  category: 'personal' | 'sensitive' | 'business' | 'technical';
  required: boolean;
  purpose: string;
}

// Data retention policies
export const DATA_RETENTION_POLICIES: DataRetentionPolicy[] = [
  {
    category: 'contact_forms',
    retentionPeriod: 365, // 1 year
    description: 'Contact form submissions for customer service and follow-up'
  },
  {
    category: 'payment_data',
    retentionPeriod: 2555, // 7 years (legal requirement)
    description: 'Payment records for accounting and legal compliance'
  },
  {
    category: 'client_communications',
    retentionPeriod: 1095, // 3 years
    description: 'Email communications and service delivery records'
  },
  {
    category: 'analytics_data',
    retentionPeriod: 730, // 2 years
    description: 'Website analytics and usage statistics'
  },
  {
    category: 'marketing_data',
    retentionPeriod: 1095, // 3 years
    description: 'Marketing preferences and campaign data'
  }
];

// Personal data fields mapping
export const PERSONAL_DATA_FIELDS: PersonalDataField[] = [
  {
    field: 'name',
    category: 'personal',
    required: true,
    purpose: 'Customer identification and communication'
  },
  {
    field: 'email',
    category: 'personal',
    required: true,
    purpose: 'Primary communication channel'
  },
  {
    field: 'phone',
    category: 'personal',
    required: false,
    purpose: 'Alternative communication method'
  },
  {
    field: 'businessName',
    category: 'business',
    required: false,
    purpose: 'Service customization and business records'
  },
  {
    field: 'businessType',
    category: 'business',
    required: false,
    purpose: 'Service recommendation and compliance requirements'
  },
  {
    field: 'complianceNeeds',
    category: 'business',
    required: false,
    purpose: 'Service matching and proposal generation'
  },
  {
    field: 'ipAddress',
    category: 'technical',
    required: false,
    purpose: 'Security, fraud prevention, and analytics'
  },
  {
    field: 'userAgent',
    category: 'technical',
    required: false,
    purpose: 'Technical support and compatibility'
  }
];

// Data processing purposes
export const PROCESSING_PURPOSES = {
  SERVICE_DELIVERY: 'Providing requested business compliance services',
  COMMUNICATION: 'Communicating about services and responding to inquiries',
  PAYMENT_PROCESSING: 'Processing payments and maintaining financial records',
  LEGAL_COMPLIANCE: 'Meeting legal and regulatory requirements',
  FRAUD_PREVENTION: 'Preventing fraud and ensuring security',
  SERVICE_IMPROVEMENT: 'Improving our services and user experience',
  MARKETING: 'Sending relevant marketing communications (with consent)'
};

// Legal basis for processing
export const LEGAL_BASIS = {
  CONSENT: 'User has given clear consent for processing',
  CONTRACT: 'Processing is necessary for contract performance',
  LEGAL_OBLIGATION: 'Processing is required by law',
  LEGITIMATE_INTEREST: 'Processing is necessary for legitimate business interests',
  VITAL_INTERESTS: 'Processing is necessary to protect vital interests',
  PUBLIC_TASK: 'Processing is necessary for public task performance'
};

// Data anonymization utilities
export const anonymizeData = (data: Record<string, any>): Record<string, any> => {
  const anonymized = { ...data };

  // Remove or hash personal identifiers
  if (anonymized.email) {
    anonymized.email = hashString(anonymized.email);
  }

  if (anonymized.phone) {
    anonymized.phone = hashString(anonymized.phone);
  }

  if (anonymized.name) {
    anonymized.name = 'Anonymous User';
  }

  if (anonymized.ipAddress) {
    anonymized.ipAddress = anonymizeIP(anonymized.ipAddress);
  }

  return anonymized;
};

// Hash string for anonymization
const hashString = (input: string): string => {
  const crypto = require('crypto');
  return crypto.createHash('sha256').update(input).digest('hex').substring(0, 16);
};

// Anonymize IP address (remove last octet)
const anonymizeIP = (ip: string): string => {
  const parts = ip.split('.');
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
  }
  return 'anonymized';
};

// Data export utilities (for GDPR data portability)
export const exportUserData = (userId: string, userData: Record<string, any>) => {
  return {
    exportDate: new Date().toISOString(),
    userId,
    data: {
      personalInformation: {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        businessName: userData.businessName,
        businessType: userData.businessType
      },
      serviceHistory: userData.services || [],
      communications: userData.communications || [],
      preferences: userData.preferences || {},
      consentHistory: userData.consents || []
    },
    dataRetentionInfo: DATA_RETENTION_POLICIES,
    rightsInformation: {
      rightToAccess: 'You can request access to your personal data',
      rightToRectification: 'You can request correction of inaccurate data',
      rightToErasure: 'You can request deletion of your data',
      rightToPortability: 'You can request a copy of your data',
      rightToObject: 'You can object to certain processing activities',
      rightToRestrict: 'You can request restriction of processing'
    }
  };
};

// Data deletion utilities (for right to erasure)
export const deleteUserData = async (userId: string): Promise<boolean> => {
  try {
    // In production, this would delete from actual database
    console.log(`Deleting all data for user: ${userId}`);
    
    // Delete from different data stores
    // await deleteFromContactForms(userId);
    // await deleteFromCommunications(userId);
    // await deleteFromAnalytics(userId);
    // await anonymizePaymentRecords(userId); // Keep for legal compliance but anonymize
    
    return true;
  } catch (error) {
    console.error('Error deleting user data:', error);
    return false;
  }
};

// Consent management
export interface ConsentRecord {
  userId: string;
  purpose: string;
  granted: boolean;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
}

export const recordConsent = (consent: Omit<ConsentRecord, 'timestamp'>): ConsentRecord => {
  return {
    ...consent,
    timestamp: new Date()
  };
};

export const checkConsent = (userId: string, purpose: string): boolean => {
  // In production, check from database
  // This is a mock implementation
  return true;
};

// Cookie consent utilities
export const COOKIE_CATEGORIES = {
  NECESSARY: {
    name: 'Necessary',
    description: 'Essential cookies for website functionality',
    required: true
  },
  ANALYTICS: {
    name: 'Analytics',
    description: 'Cookies for website analytics and performance monitoring',
    required: false
  },
  MARKETING: {
    name: 'Marketing',
    description: 'Cookies for marketing and advertising purposes',
    required: false
  },
  PREFERENCES: {
    name: 'Preferences',
    description: 'Cookies to remember your preferences and settings',
    required: false
  }
};

export const getCookieConsentStatus = (): Record<string, boolean> => {
  if (typeof window === 'undefined') return {};

  try {
    const consent = localStorage.getItem('cookie-consent');
    return consent ? JSON.parse(consent) : {};
  } catch {
    return {};
  }
};

export const setCookieConsent = (consents: Record<string, boolean>): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem('cookie-consent', JSON.stringify({
      ...consents,
      timestamp: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error saving cookie consent:', error);
  }
};