// Enhanced form validation with comprehensive error handling

import { ValidationError, createValidationError, ERROR_CODES } from './error-types';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
  message?: string;
}

export interface ValidationSchema {
  [field: string]: ValidationRule;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  errorMap: Record<string, string>;
}

// Enhanced validation functions
export const validateField = (
  fieldName: string,
  value: any,
  rule: ValidationRule
): ValidationError | null => {
  // Required validation
  if (rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
    return createValidationError(
      fieldName,
      ERROR_CODES.VALIDATION_REQUIRED,
      rule.message || `${fieldName} is required`
    );
  }

  // Skip other validations if field is empty and not required
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return null;
  }

  // Length validations
  if (rule.minLength && value.length < rule.minLength) {
    return createValidationError(
      fieldName,
      ERROR_CODES.VALIDATION_LENGTH,
      rule.message || `${fieldName} must be at least ${rule.minLength} characters`
    );
  }

  if (rule.maxLength && value.length > rule.maxLength) {
    return createValidationError(
      fieldName,
      ERROR_CODES.VALIDATION_LENGTH,
      rule.message || `${fieldName} must be no more than ${rule.maxLength} characters`
    );
  }

  // Pattern validation
  if (rule.pattern && !rule.pattern.test(value)) {
    return createValidationError(
      fieldName,
      ERROR_CODES.VALIDATION_FORMAT,
      rule.message || `${fieldName} format is invalid`
    );
  }

  // Custom validation
  if (rule.custom) {
    const customResult = rule.custom(value);
    if (customResult !== true) {
      return createValidationError(
        fieldName,
        ERROR_CODES.VALIDATION_CUSTOM,
        typeof customResult === 'string' ? customResult : rule.message || `${fieldName} is invalid`
      );
    }
  }

  return null;
};

export const validateForm = (data: Record<string, any>, schema: ValidationSchema): ValidationResult => {
  const errors: ValidationError[] = [];

  Object.entries(schema).forEach(([fieldName, rule]) => {
    const error = validateField(fieldName, data[fieldName], rule);
    if (error) {
      errors.push(error);
    }
  });

  const errorMap: Record<string, string> = {};
  errors.forEach(error => {
    errorMap[error.field] = error.message;
  });

  return {
    isValid: errors.length === 0,
    errors,
    errorMap
  };
};

// Predefined validation schemas
export const contactFormSchema: ValidationSchema = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100,
    message: 'Name must be between 2 and 100 characters'
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  phone: {
    pattern: /^(\+267|267)?[67]\d{7}$/,
    message: 'Please enter a valid Botswana phone number'
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 1000,
    message: 'Message must be between 10 and 1000 characters'
  }
};

export const businessInfoSchema: ValidationSchema = {
  businessName: {
    required: true,
    minLength: 2,
    maxLength: 100,
    message: 'Business name must be between 2 and 100 characters'
  },
  businessType: {
    required: true,
    message: 'Please select a business type'
  }
};

export const paymentFormSchema: ValidationSchema = {
  amount: {
    required: true,
    custom: (value) => {
      const num = parseFloat(value);
      return !isNaN(num) && num > 0 || 'Amount must be a positive number';
    }
  },
  paymentMethod: {
    required: true,
    custom: (value) => {
      const validMethods = ['visa', 'orange_money', 'myzaka', 'smega'];
      return validMethods.includes(value) || 'Please select a valid payment method';
    }
  },
  customerName: {
    required: true,
    minLength: 2,
    message: 'Customer name is required'
  },
  customerEmail: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  }
};

// Real-time validation hook
export const useFormValidation = (schema: ValidationSchema) => {
  const validateSingleField = (fieldName: string, value: any) => {
    const rule = schema[fieldName];
    if (!rule) return null;

    return validateField(fieldName, value, rule);
  };

  const validateAllFields = (data: Record<string, any>) => {
    return validateForm(data, schema);
  };

  return {
    validateField: validateSingleField,
    validateForm: validateAllFields
  };
};

// Async validation support
export interface AsyncValidationRule extends ValidationRule {
  asyncValidator?: (value: any) => Promise<boolean | string>;
}

export const validateFieldAsync = async (
  fieldName: string,
  value: any,
  rule: AsyncValidationRule
): Promise<ValidationError | null> => {
  // Run synchronous validations first
  const syncError = validateField(fieldName, value, rule);
  if (syncError) return syncError;

  // Run async validation if present
  if (rule.asyncValidator) {
    try {
      const result = await rule.asyncValidator(value);
      if (result !== true) {
        return createValidationError(
          fieldName,
          ERROR_CODES.VALIDATION_CUSTOM,
          typeof result === 'string' ? result : rule.message || `${fieldName} is invalid`
        );
      }
    } catch (error) {
      return createValidationError(
        fieldName,
        ERROR_CODES.VALIDATION_CUSTOM,
        'Validation failed due to network error'
      );
    }
  }

  return null;
};

// Validation utilities
export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

export const validateBotswanaPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return /^(267)?[67]\d{7}$/.test(cleaned);
};

export const validateBusinessEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const blockedDomains = ['tempmail.com', '10minutemail.com', 'guerrillamail.com'];
  
  if (!emailRegex.test(email)) return false;
  
  const domain = email.split('@')[1]?.toLowerCase();
  return !blockedDomains.includes(domain);
};

export const validateStrongPassword = (password: string): string | boolean => {
  if (password.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
  if (!/\d/.test(password)) return 'Password must contain at least one number';
  if (!/[!@#$%^&*]/.test(password)) return 'Password must contain at least one special character';
  return true;
};