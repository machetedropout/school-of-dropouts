// Application constants and configuration

export const BUSINESS_TYPES = [
  'Sole Proprietorship',
  'Partnership',
  'Private Company (Pty Ltd)',
  'Public Company',
  'Non-Profit Organization',
  'Cooperative',
  'Other'
] as const;

export const COMPLIANCE_SERVICES = [
  'CIPA Company Registration',
  'BURS Tax Registration',
  'Bank Account Setup',
  'Trading License',
  'PPRA Tendering Codes',
  'VAT Registration',
  'PAYE Registration',
  'Workers Compensation',
  'Other'
] as const;

export const CONTACT_METHODS = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone Call' },
  { value: 'whatsapp', label: 'WhatsApp' }
];

export const PAYMENT_METHODS = [
  { id: 'visa', name: 'VISA Card', type: 'card' },
  { id: 'orange_money', name: 'Orange Money', type: 'mobile_money' },
  { id: 'myzaka', name: 'MyZaka', type: 'mobile_money' },
  { id: 'smega', name: 'Smega', type: 'mobile_money' }
] as const;

export const CURRENCIES = {
  BWP: { code: 'BWP', symbol: 'P', name: 'Botswana Pula' },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar' }
} as const;

export const COMPANY_INFO = {
  name: 'School of Dropouts',
  tagline: 'Start Yesterday. Stay Different.',
  phone: '+267 123 4567',
  email: 'hello@schoolofdropouts.com',
  whatsapp: '+267 123 4567',
  address: 'Gaborone, Botswana'
} as const;