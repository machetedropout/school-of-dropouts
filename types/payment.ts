// Payment processing interfaces

export interface PaymentGateway {
  id: string;
  name: string;
  type: "card" | "mobile_money";
  isActive: boolean;
  supportedCurrencies: string[];
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  clientSecret?: string;
  status: "requires_payment_method" | "requires_confirmation" | "processing" | "succeeded" | "canceled";
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  error?: string;
  redirectUrl?: string;
}

export interface MobileMoneyProvider {
  id: string;
  name: "Orange Money" | "MyZaka" | "Smega";
  code: "orange_money" | "myzaka" | "smega";
  isActive: boolean;
  minAmount: number;
  maxAmount: number;
  currency: "BWP";
}