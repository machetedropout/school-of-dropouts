// Payment cancel page for DPO redirects

'use client'

import { useRouter, useSearchParams } from 'next/navigation';
import { Section, Button, Card } from '@/components';
import { XCircle, ArrowLeft, MessageCircle, RefreshCw, CreditCard } from 'lucide-react';

export default function PaymentCancelPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const transactionId = searchParams.get('ID');

  return (
    <Section padding="lg" background="white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-red-600">Payment Cancelled</h1>
          <p className="text-gray-600">
            Your payment was cancelled or could not be processed. No charges have been made to your account.
          </p>
        </div>

        {transactionId && (
          <Card className="text-left mb-8">
            <h2 className="text-xl font-semibold mb-4">Transaction Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Transaction ID:</span>
                <span className="font-mono text-sm">{transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium text-red-600">Cancelled</span>
              </div>
            </div>
          </Card>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-yellow-800 mb-2">Common Reasons for Payment Cancellation:</h3>
          <ul className="text-sm text-yellow-700 space-y-2 text-left">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Payment was manually cancelled by the user</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Insufficient funds or card declined</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Browser or connection issues during payment</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Payment session expired</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="text-center p-4">
            <RefreshCw className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-2">Try Again</h3>
            <p className="text-sm text-gray-600 mb-3">
              Return to checkout and retry your payment
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => router.back()}
            >
              Retry Payment
            </Button>
          </Card>

          <Card className="text-center p-4">
            <CreditCard className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-2">Different Method</h3>
            <p className="text-sm text-gray-600 mb-3">
              Try a different payment method or card
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => router.push('/start')}
            >
              Browse Services
            </Button>
          </Card>

          <Card className="text-center p-4">
            <MessageCircle className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-2">Get Help</h3>
            <p className="text-sm text-gray-600 mb-3">
              Contact our support team for assistance
            </p>
            <a href="https://wa.me/26771234567" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="sm"
              >
                WhatsApp Us
              </Button>
            </a>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Checkout
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push('/')}
          >
            Return to Homepage
          </Button>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Need immediate assistance?</p>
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