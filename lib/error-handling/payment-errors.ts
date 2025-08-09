// Payment-specific error handling with recovery options

import { PaymentError, createPaymentError, ERROR_CODES } from './error-types';

export interface IPaymentErrorHandler {
  handleError: (error: any, context?: PaymentContext) => PaymentError;
  getRecoveryOptions: (error: PaymentError) => RecoveryOption[];
}

export interface PaymentContext {
  paymentMethod: string;
  amount: number;
  currency: string;
  transactionId?: string;
  clientId?: string;
}

export interface RecoveryOption {
  id: string;
  label: string;
  description: string;
  action: () => void;
  priority: 'high' | 'medium' | 'low';
}

// Payment error patterns and their mappings
const ERROR_PATTERNS = {
  // Card errors
  CARD_DECLINED: /declined|insufficient|invalid.*card/i,
  CARD_EXPIRED: /expired|exp/i,
  CARD_INVALID: /invalid.*card|card.*invalid/i,
  
  // Mobile money errors
  MOBILE_INSUFFICIENT: /insufficient.*funds|low.*balance/i,
  MOBILE_INVALID_PIN: /invalid.*pin|wrong.*pin/i,
  MOBILE_NETWORK: /network.*error|connection.*failed/i,
  MOBILE_LIMIT_EXCEEDED: /limit.*exceeded|maximum.*amount/i,
  
  // General errors
  TIMEOUT: /timeout|timed.*out/i,
  NETWORK: /network|connection|internet/i,
  SERVER: /server.*error|internal.*error/i,
  MAINTENANCE: /maintenance|unavailable/i
};

export class PaymentErrorHandler implements IPaymentErrorHandler {
  handleError(error: any, context?: PaymentContext): PaymentError {
    const errorMessage = this.extractErrorMessage(error);
    const errorCode = this.classifyError(errorMessage, context);
    
    return createPaymentError(
      errorCode,
      error,
      context?.paymentMethod,
      context?.transactionId
    );
  }

  private extractErrorMessage(error: any): string {
    if (typeof error === 'string') return error;
    if (error?.message) return error.message;
    if (error?.error) return error.error;
    if (error?.details) return error.details;
    return 'Unknown payment error';
  }

  private classifyError(message: string, context?: PaymentContext): string {
    // Check for specific error patterns
    if (ERROR_PATTERNS.CARD_DECLINED.test(message)) {
      return ERROR_CODES.PAYMENT_DECLINED;
    }
    
    if (ERROR_PATTERNS.CARD_EXPIRED.test(message)) {
      return ERROR_CODES.PAYMENT_EXPIRED;
    }
    
    if (ERROR_PATTERNS.MOBILE_INSUFFICIENT.test(message)) {
      return ERROR_CODES.PAYMENT_INSUFFICIENT_FUNDS;
    }
    
    if (ERROR_PATTERNS.TIMEOUT.test(message)) {
      return ERROR_CODES.NETWORK_TIMEOUT;
    }
    
    if (ERROR_PATTERNS.NETWORK.test(message)) {
      return ERROR_CODES.PAYMENT_NETWORK_ERROR;
    }
    
    if (ERROR_PATTERNS.SERVER.test(message)) {
      return ERROR_CODES.NETWORK_SERVER_ERROR;
    }
    
    // Context-based classification
    if (context?.paymentMethod && !['visa', 'orange_money', 'myzaka', 'smega'].includes(context.paymentMethod)) {
      return ERROR_CODES.PAYMENT_INVALID_METHOD;
    }
    
    // Default to generic payment error
    return ERROR_CODES.PAYMENT_NETWORK_ERROR;
  }

  getRecoveryOptions(error: PaymentError, context?: PaymentContext): RecoveryOption[] {
    const options: RecoveryOption[] = [];

    switch (error.code) {
      case ERROR_CODES.PAYMENT_DECLINED:
        options.push(
          {
            id: 'try_different_card',
            label: 'Try Different Card',
            description: 'Use a different payment card',
            action: () => this.switchPaymentMethod('visa'),
            priority: 'high'
          },
          {
            id: 'use_mobile_money',
            label: 'Use Mobile Money',
            description: 'Pay with Orange Money, MyZaka, or Smega',
            action: () => this.switchPaymentMethod('mobile_money'),
            priority: 'high'
          },
          {
            id: 'contact_bank',
            label: 'Contact Your Bank',
            description: 'Check with your bank about the declined payment',
            action: () => this.contactSupport('bank'),
            priority: 'medium'
          }
        );
        break;

      case ERROR_CODES.PAYMENT_INSUFFICIENT_FUNDS:
        options.push(
          {
            id: 'add_funds',
            label: 'Add Funds',
            description: 'Add money to your account and try again',
            action: () => this.addFunds(),
            priority: 'high'
          },
          {
            id: 'different_method',
            label: 'Different Payment Method',
            description: 'Try a different payment method',
            action: () => this.switchPaymentMethod(),
            priority: 'high'
          },
          {
            id: 'payment_plan',
            label: 'Payment Plan',
            description: 'Contact us about payment plan options',
            action: () => this.contactSupport('payment_plan'),
            priority: 'medium'
          }
        );
        break;

      case ERROR_CODES.PAYMENT_NETWORK_ERROR:
      case ERROR_CODES.NETWORK_TIMEOUT:
        options.push(
          {
            id: 'retry_payment',
            label: 'Try Again',
            description: 'Retry the payment',
            action: () => this.retryPayment(),
            priority: 'high'
          },
          {
            id: 'check_connection',
            label: 'Check Connection',
            description: 'Ensure you have a stable internet connection',
            action: () => this.checkConnection(),
            priority: 'medium'
          },
          {
            id: 'different_method',
            label: 'Different Method',
            description: 'Try a different payment method',
            action: () => this.switchPaymentMethod(),
            priority: 'medium'
          }
        );
        break;

      case ERROR_CODES.PAYMENT_EXPIRED:
        options.push(
          {
            id: 'start_new_payment',
            label: 'Start New Payment',
            description: 'Begin a new payment session',
            action: () => this.startNewPayment(),
            priority: 'high'
          }
        );
        break;

      default:
        options.push(
          {
            id: 'retry_payment',
            label: 'Try Again',
            description: 'Retry the payment',
            action: () => this.retryPayment(),
            priority: 'high'
          },
          {
            id: 'contact_support',
            label: 'Contact Support',
            description: 'Get help from our support team',
            action: () => this.contactSupport('general'),
            priority: 'medium'
          }
        );
    }

    // Always add contact support as a fallback
    if (!options.some(opt => opt.id === 'contact_support')) {
      options.push({
        id: 'contact_support',
        label: 'Contact Support',
        description: 'Get help from our support team',
        action: () => this.contactSupport('general'),
        priority: 'low'
      });
    }

    return options.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  // Recovery action implementations
  private switchPaymentMethod(preferredMethod?: string) {
    // Implementation would trigger payment method selection
    console.log('Switching payment method to:', preferredMethod);
  }

  private retryPayment() {
    // Implementation would retry the current payment
    console.log('Retrying payment');
  }

  private startNewPayment() {
    // Implementation would start a fresh payment session
    console.log('Starting new payment session');
  }

  private addFunds() {
    // Implementation would guide user to add funds
    console.log('Redirecting to add funds');
  }

  private checkConnection() {
    // Implementation would check network connectivity
    console.log('Checking network connection');
  }

  private contactSupport(type: string) {
    const messages = {
      bank: 'I need help with a declined payment. Can you help me contact my bank?',
      payment_plan: 'I\'d like to discuss payment plan options for my service.',
      general: 'I\'m having trouble with my payment. Can you help?'
    };

    const message = messages[type as keyof typeof messages] || messages.general;
    const whatsappUrl = `https://wa.me/26771234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }
}

// Export singleton instance
export const paymentErrorHandler = new PaymentErrorHandler();

// Utility functions for payment error handling
export const isRetryablePaymentError = (error: PaymentError): boolean => {
  const retryableCodes = [
    ERROR_CODES.PAYMENT_NETWORK_ERROR,
    ERROR_CODES.NETWORK_TIMEOUT,
    ERROR_CODES.NETWORK_SERVER_ERROR
  ];
  
  return retryableCodes.includes(error.code as any);
};

export const getPaymentErrorSeverity = (error: PaymentError): 'low' | 'medium' | 'high' => {
  const highSeverityCodes = [
    ERROR_CODES.PAYMENT_DECLINED,
    ERROR_CODES.PAYMENT_INSUFFICIENT_FUNDS
  ];
  
  const mediumSeverityCodes = [
    ERROR_CODES.PAYMENT_EXPIRED,
    ERROR_CODES.PAYMENT_INVALID_METHOD
  ];
  
  if (highSeverityCodes.includes(error.code as any)) return 'high';
  if (mediumSeverityCodes.includes(error.code as any)) return 'medium';
  return 'low';
};

export const formatPaymentErrorForUser = (error: PaymentError): string => {
  const baseMessage = error.userMessage;
  
  if (error.paymentMethod) {
    const methodNames = {
      visa: 'card',
      orange_money: 'Orange Money',
      myzaka: 'MyZaka',
      smega: 'Smega'
    };
    
    const methodName = methodNames[error.paymentMethod as keyof typeof methodNames] || error.paymentMethod;
    return `${baseMessage} (${methodName})`;
  }
  
  return baseMessage;
};