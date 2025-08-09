// Payment form component with support for VISA and mobile money

'use client'

import { useState, useEffect } from 'react';
import { Button, Input, Select, Card, LoadingSpinner } from '@/components/ui';
import { getPaymentMethods, PaymentMethod } from '@/lib/payments/payment-processor';
import { MOBILE_MONEY_PROVIDERS } from '@/lib/payments/mobile-money';
import { CreditCard, Smartphone, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface PaymentFormProps {
  amount: number;
  currency: 'BWP' | 'USD';
  serviceId: string;
  serviceTitle: string;
  clientInfo: {
    name: string;
    email: string;
    phone?: string;
    businessName?: string;
    businessType?: string;
  };
  onSuccess: (paymentId: string) => void;
  onError: (error: string) => void;
}

export default function PaymentForm({
  amount,
  currency,
  serviceId,
  serviceTitle,
  clientInfo,
  onSuccess,
  onError
}: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('visa');
  const [phoneNumber, setPhoneNumber] = useState(clientInfo.phone || '');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'pending' | 'completed' | 'failed'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [paymentId, setPaymentId] = useState('');

  const paymentMethods = getPaymentMethods();
  const availableMethods = paymentMethods.filter(method => 
    method.isActive && method.currencies.includes(currency)
  );

  const selectedMethodInfo = paymentMethods.find(m => m.id === selectedMethod);

  const handlePayment = async () => {
    if (!clientInfo.name || !clientInfo.email) {
      onError('Customer information is required');
      return;
    }

    if (selectedMethod !== 'visa' && !phoneNumber) {
      onError('Phone number is required for mobile money payments');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');
    setStatusMessage('Initiating payment...');

    try {
      const response = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          currency,
          paymentMethod: selectedMethod,
          customerName: clientInfo.name,
          customerEmail: clientInfo.email,
          customerPhone: phoneNumber,
          serviceId,
          clientId: `client_${Date.now()}`,
          serviceDescription: serviceTitle,
          businessName: clientInfo.businessName,
          businessType: clientInfo.businessType
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Payment failed');
      }

      setPaymentId(result.paymentId);

      if (selectedMethod === 'visa') {
        // Handle DPO card payment
        await handleCardPayment(result);
      } else {
        // Handle mobile money payment
        await handleMobileMoneyPayment(result);
      }

    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus('failed');
      setStatusMessage(error instanceof Error ? error.message : 'Payment failed');
      onError(error instanceof Error ? error.message : 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCardPayment = async (result: any) => {
    if (result.redirectUrl) {
      // Redirect to DPO payment page
      setStatusMessage('Redirecting to secure payment page...');
      window.location.href = result.redirectUrl;
    } else {
      // Handle in-page payment flow
      setStatusMessage('Processing card payment...');
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Check payment status
      const statusResponse = await fetch(
        `/api/payments/status?paymentId=${result.paymentId}&paymentMethod=visa`
      );
      const statusResult = await statusResponse.json();

      if (statusResult.success && statusResult.status === 'completed') {
        setPaymentStatus('completed');
        setStatusMessage('Payment completed successfully!');
        onSuccess(paymentId);
      } else {
        setPaymentStatus('failed');
        setStatusMessage('Payment failed. Please try again.');
        onError('Payment failed');
      }
    }
  };

  const handleMobileMoneyPayment = async (result: any) => {
    setPaymentStatus('pending');
    setStatusMessage(result.message);

    // Poll for payment status
    const pollInterval = setInterval(async () => {
      try {
        const statusResponse = await fetch(
          `/api/payments/status?paymentId=${result.paymentId}&paymentMethod=${selectedMethod}`
        );
        const statusResult = await statusResponse.json();

        if (statusResult.success) {
          setStatusMessage(statusResult.message);

          if (statusResult.status === 'completed') {
            clearInterval(pollInterval);
            setPaymentStatus('completed');
            onSuccess(result.paymentId);
          } else if (statusResult.status === 'failed') {
            clearInterval(pollInterval);
            setPaymentStatus('failed');
            onError(statusResult.message);
          }
        }
      } catch (error) {
        console.error('Status check error:', error);
      }
    }, 5000); // Check every 5 seconds

    // Stop polling after 5 minutes
    setTimeout(() => {
      clearInterval(pollInterval);
      if (paymentStatus === 'pending') {
        setPaymentStatus('failed');
        setStatusMessage('Payment timeout. Please contact support.');
        onError('Payment timeout');
      }
    }, 300000);
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'processing':
        return <LoadingSpinner size="sm" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Payment Details</h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Service:</span>
            <span className="font-medium">{serviceTitle}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Amount:</span>
            <span className="text-xl font-bold text-sod-red">
              {currency === 'BWP' ? 'P' : '$'}{amount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {paymentStatus === 'idle' && (
        <>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Payment Method
            </label>
            <div className="space-y-3">
              {availableMethods.map((method) => (
                <div
                  key={method.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedMethod === method.id
                      ? 'border-sod-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedMethod(method.id as PaymentMethod)}
                >
                  <div className="flex items-center">
                    <div className="mr-3">
                      {method.type === 'card' ? (
                        <CreditCard className="w-6 h-6 text-gray-600" />
                      ) : (
                        <Smartphone className="w-6 h-6 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{method.name}</div>
                      <div className="text-sm text-gray-500">{method.description}</div>
                      {'minAmount' in method && 'maxAmount' in method && method.minAmount && method.maxAmount && (
                        <div className="text-xs text-gray-400">
                          Limits: P{method.minAmount} - P{method.maxAmount.toLocaleString()}
                        </div>
                      )}
                    </div>
                    <div className="ml-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedMethod === method.id
                          ? 'border-sod-red bg-sod-red'
                          : 'border-gray-300'
                      }`}>
                        {selectedMethod === method.id && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedMethod !== 'visa' && (
            <div className="mb-6">
              <Input
                label="Phone Number *"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="71234567"
                helperText={`Enter your ${selectedMethodInfo?.name} phone number`}
              />
            </div>
          )}

          <Button
            variant="primary"
            className="w-full"
            onClick={handlePayment}
            disabled={isProcessing || (selectedMethod !== 'visa' && !phoneNumber)}
          >
            {isProcessing ? 'Processing...' : `Pay ${currency === 'BWP' ? 'P' : '$'}${amount.toLocaleString()}`}
          </Button>
        </>
      )}

      {paymentStatus !== 'idle' && (
        <div className="text-center">
          <div className="mb-4">
            {getStatusIcon()}
          </div>
          <div className="mb-4">
            <h4 className="text-lg font-semibold mb-2">
              {paymentStatus === 'processing' && 'Processing Payment'}
              {paymentStatus === 'pending' && 'Payment Pending'}
              {paymentStatus === 'completed' && 'Payment Successful!'}
              {paymentStatus === 'failed' && 'Payment Failed'}
            </h4>
            <p className="text-gray-600">{statusMessage}</p>
          </div>

          {paymentStatus === 'pending' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-yellow-800">
                Please check your phone and complete the payment using your mobile money PIN.
              </p>
            </div>
          )}

          {paymentStatus === 'completed' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800">
                Thank you! We'll contact you within 24 hours to begin your service.
              </p>
            </div>
          )}

          {paymentStatus === 'failed' && (
            <Button
              variant="outline"
              onClick={() => {
                setPaymentStatus('idle');
                setStatusMessage('');
                setPaymentId('');
              }}
            >
              Try Again
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}