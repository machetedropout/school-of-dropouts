// Mobile money payment integration for Botswana providers

export interface MobileMoneyProvider {
  id: string;
  name: string;
  code: 'orange_money' | 'myzaka' | 'smega';
  isActive: boolean;
  minAmount: number;
  maxAmount: number;
  currency: 'BWP';
  apiEndpoint?: string;
  supportedNetworks?: string[];
}

export const MOBILE_MONEY_PROVIDERS: MobileMoneyProvider[] = [
  {
    id: 'orange_money',
    name: 'Orange Money',
    code: 'orange_money',
    isActive: true,
    minAmount: 10,
    maxAmount: 50000,
    currency: 'BWP',
    supportedNetworks: ['Orange']
  },
  {
    id: 'myzaka',
    name: 'MyZaka',
    code: 'myzaka',
    isActive: true,
    minAmount: 5,
    maxAmount: 30000,
    currency: 'BWP',
    supportedNetworks: ['BTC', 'Mascom']
  },
  {
    id: 'smega',
    name: 'Smega',
    code: 'smega',
    isActive: true,
    minAmount: 10,
    maxAmount: 25000,
    currency: 'BWP',
    supportedNetworks: ['Smega']
  }
];

export interface MobileMoneyPaymentRequest {
  amount: number;
  currency: 'BWP';
  phoneNumber: string;
  provider: 'orange_money' | 'myzaka' | 'smega';
  customerName: string;
  customerEmail: string;
  serviceId: string;
  clientId: string;
  reference: string;
}

export interface MobileMoneyPaymentResponse {
  success: boolean;
  transactionId?: string;
  reference: string;
  status: 'pending' | 'completed' | 'failed';
  message: string;
  redirectUrl?: string;
}

export const validatePhoneNumber = (phoneNumber: string, provider: string): boolean => {
  // Remove all non-digits
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  // Botswana phone number validation
  if (cleaned.length === 8) {
    // Local format (e.g., 71234567)
    return /^[67]\d{7}$/.test(cleaned);
  } else if (cleaned.length === 11 && cleaned.startsWith('267')) {
    // International format (e.g., 26771234567)
    return /^267[67]\d{7}$/.test(cleaned);
  }
  
  return false;
};

export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  if (cleaned.length === 8) {
    return `267${cleaned}`;
  } else if (cleaned.length === 11 && cleaned.startsWith('267')) {
    return cleaned;
  }
  
  throw new Error('Invalid phone number format');
};

export const getProviderByCode = (code: string): MobileMoneyProvider | undefined => {
  return MOBILE_MONEY_PROVIDERS.find(provider => provider.code === code);
};

export const validatePaymentAmount = (amount: number, provider: MobileMoneyProvider): boolean => {
  return amount >= provider.minAmount && amount <= provider.maxAmount;
};

// Simulated mobile money payment processing
// In production, this would integrate with actual mobile money APIs
export const processMobileMoneyPayment = async (
  request: MobileMoneyPaymentRequest
): Promise<MobileMoneyPaymentResponse> => {
  try {
    const provider = getProviderByCode(request.provider);
    if (!provider) {
      return {
        success: false,
        reference: request.reference,
        status: 'failed',
        message: 'Invalid payment provider'
      };
    }

    if (!provider.isActive) {
      return {
        success: false,
        reference: request.reference,
        status: 'failed',
        message: `${provider.name} is currently unavailable`
      };
    }

    if (!validatePaymentAmount(request.amount, provider)) {
      return {
        success: false,
        reference: request.reference,
        status: 'failed',
        message: `Amount must be between P${provider.minAmount} and P${provider.maxAmount}`
      };
    }

    if (!validatePhoneNumber(request.phoneNumber, request.provider)) {
      return {
        success: false,
        reference: request.reference,
        status: 'failed',
        message: 'Invalid phone number format'
      };
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate payment processing
    const transactionId = `${request.provider}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // In production, this would make actual API calls to mobile money providers
    // For now, we simulate a successful payment
    return {
      success: true,
      transactionId,
      reference: request.reference,
      status: 'pending', // Mobile money payments typically start as pending
      message: `Payment request sent to ${formatPhoneNumber(request.phoneNumber)}. Please check your phone and enter your PIN to complete the payment.`
    };

  } catch (error) {
    console.error('Mobile money payment error:', error);
    return {
      success: false,
      reference: request.reference,
      status: 'failed',
      message: 'Payment processing failed. Please try again.'
    };
  }
};

// Check payment status (would typically poll mobile money API)
export const checkPaymentStatus = async (
  transactionId: string,
  provider: string
): Promise<{ status: 'pending' | 'completed' | 'failed'; message: string }> => {
  try {
    // Simulate status check delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In production, this would check the actual payment status
    // For simulation, we'll randomly return completed or pending
    const isCompleted = Math.random() > 0.3; // 70% chance of completion
    
    if (isCompleted) {
      return {
        status: 'completed',
        message: 'Payment completed successfully'
      };
    } else {
      return {
        status: 'pending',
        message: 'Payment is still being processed'
      };
    }
  } catch (error) {
    return {
      status: 'failed',
      message: 'Failed to check payment status'
    };
  }
};