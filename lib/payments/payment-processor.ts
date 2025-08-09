// Unified payment processor for all payment methods

import { createPaymentIntent } from './dpo';
import { processMobileMoneyPayment, MobileMoneyPaymentResponse, MOBILE_MONEY_PROVIDERS } from './mobile-money';
import { ServicePurchaseModel } from '@/models';

export type PaymentMethod = 'visa' | 'orange_money' | 'myzaka' | 'smega';

export interface PaymentRequest {
  amount: number;
  currency: 'BWP' | 'USD';
  paymentMethod: PaymentMethod;
  customerInfo: {
    name: string;
    email: string;
    phone?: string;
  };
  serviceInfo: {
    serviceId: string;
    clientId: string;
    description: string;
  };
  metadata?: Record<string, string>;
}

export interface PaymentResponse {
  success: boolean;
  paymentId: string;
  clientSecret?: string; // For Stripe payments
  transactionId?: string; // For mobile money payments
  status: 'pending' | 'requires_confirmation' | 'processing' | 'completed' | 'failed';
  message: string;
  redirectUrl?: string;
  nextAction?: {
    type: 'redirect' | 'confirm_payment' | 'wait_for_confirmation';
    url?: string;
    instructions?: string;
  };
}

export const processPayment = async (request: PaymentRequest): Promise<PaymentResponse> => {
  try {
    // Validate payment request
    if (request.amount <= 0) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        message: 'Invalid payment amount'
      };
    }

    if (!request.customerInfo.email || !request.customerInfo.name) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        message: 'Customer information is required'
      };
    }

    // Process based on payment method
    if (request.paymentMethod === 'visa') {
      return await processCardPayment(request);
    } else {
      return await processMobilePayment(request);
    }
  } catch (error) {
    console.error('Payment processing error:', error);
    return {
      success: false,
      paymentId: '',
      status: 'failed',
      message: 'Payment processing failed. Please try again.'
    };
  }
};

const processCardPayment = async (request: PaymentRequest): Promise<PaymentResponse> => {
  try {
    const dpoPayment = await createPaymentIntent({
      amount: request.amount,
      currency: request.currency,
      customerEmail: request.customerInfo.email,
      customerName: request.customerInfo.name,
      serviceId: request.serviceInfo.serviceId,
      clientId: request.serviceInfo.clientId,
      metadata: {
        description: request.serviceInfo.description,
        ...request.metadata
      }
    });

    if (!dpoPayment.success) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        message: dpoPayment.message
      };
    }

    return {
      success: true,
      paymentId: dpoPayment.transactionId,
      status: 'pending',
      message: 'Payment created successfully',
      redirectUrl: dpoPayment.redirectUrl,
      nextAction: {
        type: 'redirect',
        url: dpoPayment.redirectUrl,
        instructions: 'You will be redirected to complete your card payment'
      }
    };
  } catch (error) {
    console.error('Card payment error:', error);
    return {
      success: false,
      paymentId: '',
      status: 'failed',
      message: 'Failed to process card payment'
    };
  }
};

const processMobilePayment = async (request: PaymentRequest): Promise<PaymentResponse> => {
  try {
    if (!request.customerInfo.phone) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        message: 'Phone number is required for mobile money payments'
      };
    }

    const provider = MOBILE_MONEY_PROVIDERS.find(p => p.code === request.paymentMethod);
    if (!provider) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        message: 'Invalid mobile money provider'
      };
    }

    const paymentReference = `SOD_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const mobilePaymentResult = await processMobileMoneyPayment({
      amount: request.amount,
      currency: 'BWP',
      phoneNumber: request.customerInfo.phone,
      provider: request.paymentMethod as 'orange_money' | 'myzaka' | 'smega',
      customerName: request.customerInfo.name,
      customerEmail: request.customerInfo.email,
      serviceId: request.serviceInfo.serviceId,
      clientId: request.serviceInfo.clientId,
      reference: paymentReference
    });

    if (!mobilePaymentResult.success) {
      return {
        success: false,
        paymentId: paymentReference,
        status: 'failed',
        message: mobilePaymentResult.message
      };
    }

    return {
      success: true,
      paymentId: paymentReference,
      transactionId: mobilePaymentResult.transactionId,
      status: 'pending',
      message: mobilePaymentResult.message,
      nextAction: {
        type: 'wait_for_confirmation',
        instructions: `Check your ${provider.name} account and enter your PIN to complete the payment`
      }
    };
  } catch (error) {
    console.error('Mobile payment error:', error);
    return {
      success: false,
      paymentId: '',
      status: 'failed',
      message: 'Failed to process mobile money payment'
    };
  }
};

export const getPaymentMethods = () => {
  return [
    {
      id: 'visa',
      name: 'VISA Card',
      type: 'card',
      icon: '💳',
      description: 'Pay securely with your VISA card',
      currencies: ['BWP', 'USD'],
      isActive: true
    },
    ...MOBILE_MONEY_PROVIDERS.map(provider => ({
      id: provider.code,
      name: provider.name,
      type: 'mobile_money',
      icon: '📱',
      description: `Pay with ${provider.name}`,
      currencies: ['BWP'],
      isActive: provider.isActive,
      minAmount: provider.minAmount,
      maxAmount: provider.maxAmount
    }))
  ];
};

export const validatePaymentMethod = (method: string, amount: number, currency: string): boolean => {
  const paymentMethods = getPaymentMethods();
  const paymentMethod = paymentMethods.find(pm => pm.id === method);
  
  if (!paymentMethod || !paymentMethod.isActive) {
    return false;
  }

  if (!paymentMethod.currencies.includes(currency)) {
    return false;
  }

  if (paymentMethod.type === 'mobile_money' && 'minAmount' in paymentMethod && 'maxAmount' in paymentMethod) {
    return amount >= paymentMethod.minAmount && amount <= paymentMethod.maxAmount;
  }

  return true;
};

// Create a service purchase record
export const createServicePurchase = (
  clientId: string,
  serviceId: string,
  paymentId: string,
  amount: number,
  currency: 'BWP' | 'USD',
  paymentMethod: PaymentMethod
): ServicePurchaseModel => {
  return ServicePurchaseModel.create(
    clientId,
    serviceId,
    amount,
    currency,
    paymentMethod
  );
};