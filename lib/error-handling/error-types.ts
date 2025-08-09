// Error types and interfaces for comprehensive error handling

export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
  userMessage: string;
  recoveryActions?: RecoveryAction[];
}

export interface RecoveryAction {
  label: string;
  action: () => void;
  type: 'primary' | 'secondary';
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface PaymentError extends AppError {
  paymentMethod?: string;
  transactionId?: string;
  alternativeOptions?: string[];
}

export interface NetworkError extends AppError {
  status?: number;
  endpoint?: string;
  retryable: boolean;
}

// Error codes
export const ERROR_CODES = {
  // Validation errors
  VALIDATION_REQUIRED: 'VALIDATION_REQUIRED',
  VALIDATION_FORMAT: 'VALIDATION_FORMAT',
  VALIDATION_LENGTH: 'VALIDATION_LENGTH',
  VALIDATION_CUSTOM: 'VALIDATION_CUSTOM',

  // Payment errors
  PAYMENT_DECLINED: 'PAYMENT_DECLINED',
  PAYMENT_INSUFFICIENT_FUNDS: 'PAYMENT_INSUFFICIENT_FUNDS',
  PAYMENT_EXPIRED: 'PAYMENT_EXPIRED',
  PAYMENT_NETWORK_ERROR: 'PAYMENT_NETWORK_ERROR',
  PAYMENT_INVALID_METHOD: 'PAYMENT_INVALID_METHOD',

  // Network errors
  NETWORK_TIMEOUT: 'NETWORK_TIMEOUT',
  NETWORK_OFFLINE: 'NETWORK_OFFLINE',
  NETWORK_SERVER_ERROR: 'NETWORK_SERVER_ERROR',
  NETWORK_NOT_FOUND: 'NETWORK_NOT_FOUND',

  // Application errors
  APP_UNAUTHORIZED: 'APP_UNAUTHORIZED',
  APP_FORBIDDEN: 'APP_FORBIDDEN',
  APP_NOT_FOUND: 'APP_NOT_FOUND',
  APP_RATE_LIMITED: 'APP_RATE_LIMITED',
  APP_MAINTENANCE: 'APP_MAINTENANCE',

  // Service errors
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  SERVICE_INVALID_REQUEST: 'SERVICE_INVALID_REQUEST',
  SERVICE_PROCESSING_ERROR: 'SERVICE_PROCESSING_ERROR'
} as const;

// Error messages
export const ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.VALIDATION_REQUIRED]: 'This field is required',
  [ERROR_CODES.VALIDATION_FORMAT]: 'Please enter a valid format',
  [ERROR_CODES.VALIDATION_LENGTH]: 'Input length is invalid',
  [ERROR_CODES.VALIDATION_CUSTOM]: 'Validation failed',
  
  [ERROR_CODES.PAYMENT_DECLINED]: 'Your payment was declined. Please try a different payment method.',
  [ERROR_CODES.PAYMENT_INSUFFICIENT_FUNDS]: 'Insufficient funds. Please check your account balance.',
  [ERROR_CODES.PAYMENT_EXPIRED]: 'Payment session expired. Please try again.',
  [ERROR_CODES.PAYMENT_NETWORK_ERROR]: 'Network error during payment. Please check your connection.',
  [ERROR_CODES.PAYMENT_INVALID_METHOD]: 'Invalid payment method selected.',
  
  [ERROR_CODES.NETWORK_TIMEOUT]: 'Request timed out. Please try again.',
  [ERROR_CODES.NETWORK_OFFLINE]: 'You appear to be offline. Please check your connection.',
  [ERROR_CODES.NETWORK_SERVER_ERROR]: 'Server error. Please try again later.',
  [ERROR_CODES.NETWORK_NOT_FOUND]: 'The requested resource was not found.',
  
  [ERROR_CODES.APP_NOT_FOUND]: 'Page not found',
  [ERROR_CODES.APP_UNAUTHORIZED]: 'You are not authorized to access this resource',
  [ERROR_CODES.APP_FORBIDDEN]: 'Access forbidden',
  [ERROR_CODES.APP_RATE_LIMITED]: 'Too many requests. Please wait a moment and try again.',
  [ERROR_CODES.APP_MAINTENANCE]: 'System is under maintenance. Please try again later.',
  
  [ERROR_CODES.SERVICE_UNAVAILABLE]: 'Service is temporarily unavailable. Please try again later.',
  [ERROR_CODES.SERVICE_INVALID_REQUEST]: 'Invalid request. Please check your input.',
  [ERROR_CODES.SERVICE_PROCESSING_ERROR]: 'Error processing your request. Please try again.'
};

// Error factory functions
export const createValidationError = (
  field: string, 
  code: string, 
  customMessage?: string
): ValidationError => ({
  field,
  code,
  message: customMessage || ERROR_MESSAGES[code] || 'Validation error'
});

export const createPaymentError = (
  code: string,
  details?: any,
  paymentMethod?: string,
  transactionId?: string
): PaymentError => ({
  code,
  message: ERROR_MESSAGES[code] || 'Payment error',
  userMessage: ERROR_MESSAGES[code] || 'Payment failed. Please try again.',
  details,
  timestamp: new Date(),
  paymentMethod,
  transactionId,
  alternativeOptions: getAlternativePaymentOptions(code)
});

export const createNetworkError = (
  status: number,
  endpoint?: string,
  customMessage?: string
): NetworkError => {
  let code: keyof typeof ERROR_CODES;
  let retryable = true;

  switch (status) {
    case 404:
      code = ERROR_CODES.NETWORK_NOT_FOUND;
      retryable = false;
      break;
    case 408:
    case 504:
      code = ERROR_CODES.NETWORK_TIMEOUT;
      break;
    case 429:
      code = ERROR_CODES.APP_RATE_LIMITED;
      break;
    case 500:
    case 502:
    case 503:
      code = ERROR_CODES.NETWORK_SERVER_ERROR;
      break;
    default:
      code = ERROR_CODES.NETWORK_SERVER_ERROR;
  }

  return {
    code,
    message: customMessage || ERROR_MESSAGES[code] || 'Network error',
    userMessage: ERROR_MESSAGES[code] || 'Something went wrong. Please try again.',
    details: { status, endpoint },
    timestamp: new Date(),
    status,
    endpoint,
    retryable
  };
};

// Helper functions
const getAlternativePaymentOptions = (errorCode: string): string[] => {
  switch (errorCode) {
    case ERROR_CODES.PAYMENT_DECLINED:
      return ['Try a different card', 'Use mobile money', 'Contact your bank'];
    case ERROR_CODES.PAYMENT_INSUFFICIENT_FUNDS:
      return ['Add funds to your account', 'Try a different payment method', 'Contact us for payment plans'];
    case ERROR_CODES.PAYMENT_NETWORK_ERROR:
      return ['Check your internet connection', 'Try again in a few minutes', 'Use a different payment method'];
    default:
      return ['Try a different payment method', 'Contact support for assistance'];
  }
};

// Error boundary types
export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: any;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; retry: () => void }>;
  onError?: (error: Error, errorInfo: any) => void;
}