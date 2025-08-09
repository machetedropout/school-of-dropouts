// Form validation utilities

import { FormValidationError } from '@/types/forms';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Botswana phone number format validation
  const phoneRegex = /^(\+267|267)?[0-9]{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateBusinessName = (name: string): boolean => {
  return name.trim().length >= 2 && name.trim().length <= 100;
};

export const validateContactForm = (data: any): FormValidationError[] => {
  const errors: FormValidationError[] = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters long' });
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address' });
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.push({ field: 'phone', message: 'Please enter a valid Botswana phone number' });
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push({ field: 'message', message: 'Message must be at least 10 characters long' });
  }

  return errors;
};

export const validateBusinessInfo = (data: any): FormValidationError[] => {
  const errors: FormValidationError[] = [];

  if (!data.businessName || !validateBusinessName(data.businessName)) {
    errors.push({ field: 'businessName', message: 'Business name must be between 2-100 characters' });
  }

  if (!data.businessType) {
    errors.push({ field: 'businessType', message: 'Please select a business type' });
  }

  if (!data.complianceNeeds || data.complianceNeeds.length === 0) {
    errors.push({ field: 'complianceNeeds', message: 'Please select at least one compliance need' });
  }

  return errors;
};

export const validateServiceData = (data: any): FormValidationError[] => {
  const errors: FormValidationError[] = [];

  if (!data.title || data.title.trim().length < 3) {
    errors.push({ field: 'title', message: 'Service title must be at least 3 characters' });
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.push({ field: 'description', message: 'Service description must be at least 10 characters' });
  }

  if (!data.pricing || !data.pricing.basePrice || data.pricing.basePrice <= 0) {
    errors.push({ field: 'pricing', message: 'Service price must be greater than 0' });
  }

  if (!data.features || data.features.length === 0) {
    errors.push({ field: 'features', message: 'Service must have at least one feature' });
  }

  return errors;
};

export const validatePaymentData = (data: any): FormValidationError[] => {
  const errors: FormValidationError[] = [];

  if (!data.amount || data.amount <= 0) {
    errors.push({ field: 'amount', message: 'Payment amount must be greater than 0' });
  }

  if (!data.paymentMethod || !['visa', 'orange_money', 'myzaka', 'smega'].includes(data.paymentMethod)) {
    errors.push({ field: 'paymentMethod', message: 'Please select a valid payment method' });
  }

  if (!data.currency || !['BWP', 'USD'].includes(data.currency)) {
    errors.push({ field: 'currency', message: 'Currency must be BWP or USD' });
  }

  return errors;
};