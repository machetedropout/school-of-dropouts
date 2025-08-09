// Formatting utilities for currency, dates, and text

import { CURRENCIES } from './constants';

export const formatCurrency = (amount: number, currency: 'BWP' | 'USD' = 'BWP'): string => {
  const currencyInfo = CURRENCIES[currency];
  return `${currencyInfo.symbol}${amount.toLocaleString()}`;
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-BW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const formatPhoneNumber = (phone: string): string => {
  // Format Botswana phone numbers
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('267')) {
    return `+267 ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  if (cleaned.length === 8) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const capitalizeFirst = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};