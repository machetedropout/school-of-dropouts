// Payment success page for DPO redirects

'use client'

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Section, Button, Card, LoadingSpinner } from '@/components';
import { CheckCircle, Users, Clock, Shield, Mail, MessageCircle, Phone } from 'lucide-react';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isVerifying, setIsVerifying] = useState(true);
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    const verifyPayment = async () => {
      const transactionId = searchParams.get('ID');
      const companyRef = searchParams.get('companyRef');

      if (!transactionId) {
        setIsVerifying(false);
        return;
      }

      try {
        // Verify payment with our API
        const response = await fetch(`/api/payments/status?paymentId=${transactionId}&paymentMethod=visa`);
        const result = await response.json();

        if (result.success && result.status === 'completed') {
          setPaymentVerified(true);
          setPaymentDetails({
            transactionId,
            companyRef,
            status: result.status,
            message: result.message
          });
        }
      } catch (error) {
        console.error('Payment verification error:', error);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyPayment();
  }, [searchParams]);

  if (isVerifying) {
    return (
      <Section padding="lg" background="white">
        <div className="max-w-2xl mx-auto text-center">
          <LoadingSpinner size="lg" text="Verifying your payment..." />
          <p className="text-gray-600 mt-4">
            Please wait while we confirm your payment details.
          </p>
        </div>
      </Section>
    );
  }

  if (!paymentVerified) {
    return (
      <Section padding="lg" background="white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-2xl">⚠️</span>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-red-600">Payment Verification Failed</h1>
          <p className="text-gray-600 mb-8">
            We couldn't verify your payment. This might be due to a processing delay or an error.
          </p>
          
          <Card className="mb-8">
            <h2 className="text-xl font-semibold mb-4">What to do next:</h2>
            <ul className="text-left space-y-3">
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-3 mt-0.5 text-blue-500" />
                <span>Wait a few minutes and refresh this page - payments can take time to process</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-3 mt-0.5 text-green-500" />
                <span>Check your email for a payment confirmation</span>
              </li>
              <li className="flex items-start">
                <MessageCircle className="w-5 h-5 mr-3 mt-0.5 text-purple-500" />
                <span>Contact us on WhatsApp if you need immediate assistance</span>
              </li>
            </ul>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
            <a href="https://wa.me/26771234567" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </a>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section padding="lg" background="white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-green-600">Payment Successful!</h1>
          <p className="text-gray-600">
            Thank you for choosing School of Dropouts. Your payment has been processed successfully.
          </p>
        </div>

        <Card className="text-left mb-8">
          <h2 className="text-xl font-semibold mb-4">Payment Confirmation</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Transaction ID:</span>
              <span className="font-mono text-sm">{paymentDetails?.transactionId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-green-600">Completed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Method:</span>
              <span className="font-medium">Card Payment</span>
            </div>
          </div>
        </Card>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-800 mb-2">What Happens Next?</h3>
          <ul className="text-sm text-blue-700 space-y-2 text-left">
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
              <span>You'll receive a confirmation email within 5 minutes</span>
            </li>
            <li className="flex items-start">
              <Users className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
              <span>Our team will contact you within 24 hours to begin your service</span>
            </li>
            <li className="flex items-start">
              <Shield className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
              <span>100% satisfaction guarantee on all deliverables</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            onClick={() => router.push('/')}
          >
            Return to Homepage
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push('/start')}
          >
            Browse More Services
          </Button>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Need help? Contact us:</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="mailto:hello@schoolofdropouts.com" className="hover:text-gray-700">
              Email Support
            </a>
            <span>•</span>
            <a href="https://wa.me/26771234567" className="hover:text-gray-700">
              WhatsApp
            </a>
            <span>•</span>
            <a href="tel:+26771234567" className="hover:text-gray-700">
              Call Us
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}