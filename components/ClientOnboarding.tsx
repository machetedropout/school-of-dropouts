// Client onboarding component for service delivery initiation

'use client'

import { useState, useEffect } from 'react';
import { Card, Button, LoadingSpinner } from '@/components/ui';
import { CheckCircle, Clock, FileText, Users, ArrowRight, Download } from 'lucide-react';
import { initiateServiceOnboarding } from '@/lib/communications/contact-manager';

interface ClientOnboardingProps {
  clientEmail: string;
  clientName: string;
  serviceId: string;
  serviceName: string;
  requirements: string[];
  timeline: string;
  onComplete?: () => void;
  className?: string;
}

export default function ClientOnboarding({
  clientEmail,
  clientName,
  serviceId,
  serviceName,
  requirements,
  timeline,
  onComplete,
  className = ''
}: ClientOnboardingProps) {
  const [onboardingStatus, setOnboardingStatus] = useState<'pending' | 'sending' | 'sent' | 'error'>('pending');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInitiateOnboarding = async () => {
    setOnboardingStatus('sending');
    setErrorMessage('');

    try {
      const result = await initiateServiceOnboarding(
        clientEmail,
        clientName,
        serviceId,
        serviceName,
        requirements,
        timeline
      );

      if (result.success) {
        setOnboardingStatus('sent');
        if (onComplete) {
          onComplete();
        }
      } else {
        setOnboardingStatus('error');
        setErrorMessage(result.message);
      }
    } catch (error) {
      setOnboardingStatus('error');
      setErrorMessage('Failed to initiate onboarding. Please try again.');
    }
  };

  if (onboardingStatus === 'sent') {
    return (
      <Card className={`text-center ${className}`}>
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-green-600">Onboarding Initiated!</h3>
          <p className="text-gray-600">
            We've sent detailed onboarding instructions to <strong>{clientEmail}</strong>
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-800 mb-2">What happens next:</h4>
          <ul className="text-sm text-blue-700 space-y-1 text-left">
            <li>✅ Client receives onboarding email with requirements</li>
            <li>✅ Client provides required documents</li>
            <li>✅ Our team begins service processing</li>
            <li>✅ Service completion: {timeline}</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="primary"
            onClick={() => setOnboardingStatus('pending')}
          >
            Send Another Onboarding
          </Button>
          <a href={`mailto:${clientEmail}`}>
            <Button variant="secondary">
              Contact Client
            </Button>
          </a>
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Client Onboarding</h3>
        <p className="text-gray-600">
          Initiate the onboarding process for <strong>{clientName}</strong> ({serviceName})
        </p>
      </div>

      {/* Service Details */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-500">Service</div>
            <div className="font-medium">{serviceName}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Timeline</div>
            <div className="font-medium flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {timeline}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Client</div>
            <div className="font-medium">{clientName}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Email</div>
            <div className="font-medium">{clientEmail}</div>
          </div>
        </div>
      </div>

      {/* Requirements */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 flex items-center">
          <FileText className="w-4 h-4 mr-2" />
          Required Documents/Information
        </h4>
        <ul className="space-y-2">
          {requirements.map((requirement, index) => (
            <li key={index} className="flex items-start text-sm">
              <div className="w-2 h-2 bg-sod-red rounded-full mt-2 mr-3 flex-shrink-0"></div>
              {requirement}
            </li>
          ))}
        </ul>
      </div>

      {/* Error Message */}
      {onboardingStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-red-700">{errorMessage}</div>
        </div>
      )}

      {/* Onboarding Actions */}
      <div className="space-y-4">
        <Button
          variant="primary"
          className="w-full"
          onClick={handleInitiateOnboarding}
          disabled={onboardingStatus === 'sending'}
          isLoading={onboardingStatus === 'sending'}
        >
          {onboardingStatus === 'sending' ? 'Sending Onboarding Email...' : 'Send Onboarding Email'}
        </Button>

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-3">Or contact the client directly:</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <a href={`mailto:${clientEmail}?subject=Welcome to School of Dropouts - ${serviceName}`}>
              <Button variant="outline" size="sm">
                Send Email
              </Button>
            </a>
            <a href={`https://wa.me/${clientEmail.replace('@', '')}?text=Hi ${clientName}, welcome to School of Dropouts!`}>
              <Button variant="outline" size="sm">
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Onboarding Checklist */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="font-semibold mb-3">Onboarding Checklist</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            <span>Payment confirmed</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-gray-300 rounded mr-2"></div>
            <span>Onboarding email sent</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-gray-300 rounded mr-2"></div>
            <span>Client documents received</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-gray-300 rounded mr-2"></div>
            <span>Service processing started</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-gray-300 rounded mr-2"></div>
            <span>Service completed</span>
          </div>
        </div>
      </div>
    </Card>
  );
}