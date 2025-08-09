// Dynamic checkout page for service purchases

'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Section, Container, Card, Button, Input, Select, Textarea, Checkbox, LoadingSpinner } from '@/components';
import PaymentForm from '@/components/PaymentForm';
import { getServiceById } from '@/utils/services';
import { BUSINESS_TYPES, COMPLIANCE_SERVICES, CONTACT_METHODS } from '@/utils/constants';
import { validateContactForm, validateBusinessInfo } from '@/utils/validation';
import { Service } from '@/types';
import { ArrowLeft, CheckCircle, Clock, Users, Shield, Award } from 'lucide-react';

interface CheckoutPageProps {
  params: {
    service: string;
  };
}

export default function CheckoutPage({ params }: CheckoutPageProps) {
  const router = useRouter();
  const [service, setService] = useState<Service | null>(null);
  const [currentStep, setCurrentStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    complianceNeeds: [] as string[],
    message: '',
    contactPreference: 'email',
    agreeToTerms: false
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [paymentResult, setPaymentResult] = useState<{
    paymentId: string;
    status: string;
  } | null>(null);

  useEffect(() => {
    const foundService = getServiceById(params.service);
    if (foundService) {
      setService(foundService);
    }
    setIsLoading(false);
  }, [params.service]);

  const handleComplianceNeedChange = (need: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      complianceNeeds: checked 
        ? [...prev.complianceNeeds, need]
        : prev.complianceNeeds.filter(n => n !== need)
    }));
  };

  const validateForm = () => {
    setFormErrors({});
    
    const contactErrors = validateContactForm(formData);
    const businessErrors = validateBusinessInfo(formData);
    const allErrors = [...contactErrors, ...businessErrors];

    if (!formData.agreeToTerms) {
      allErrors.push({ field: 'agreeToTerms', message: 'You must agree to the terms and conditions' });
    }

    if (allErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      allErrors.forEach(error => {
        errorMap[error.field] = error.message;
      });
      setFormErrors(errorMap);
      return false;
    }

    return true;
  };

  const handleContinueToPayment = () => {
    if (validateForm()) {
      setCurrentStep('payment');
    }
  };

  const handlePaymentSuccess = (paymentId: string) => {
    setPaymentResult({
      paymentId,
      status: 'success'
    });
    setCurrentStep('confirmation');
  };

  const handlePaymentError = (error: string) => {
    console.error('Payment error:', error);
    // Stay on payment step to allow retry
  };

  if (isLoading) {
    return (
      <Section padding="lg" background="white">
        <div className="text-center">
          <LoadingSpinner size="lg" text="Loading service details..." />
        </div>
      </Section>
    );
  }

  if (!service) {
    return (
      <Section padding="lg" background="white">
        <div className="text-center max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <p className="text-gray-600 mb-6">
            The service you're looking for doesn't exist or is no longer available.
          </p>
          <Button variant="primary" onClick={() => router.push('/start')}>
            Browse Services
          </Button>
        </div>
      </Section>
    );
  }  
return (
    <>
      {/* Progress Indicator */}
      <Section padding="sm" background="gray">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center ${currentStep === 'details' ? 'text-sod-red' : currentStep === 'payment' || currentStep === 'confirmation' ? 'text-green-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === 'details' ? 'bg-sod-red text-white' : currentStep === 'payment' || currentStep === 'confirmation' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
                {currentStep === 'payment' || currentStep === 'confirmation' ? <CheckCircle className="w-4 h-4" /> : '1'}
              </div>
              <span className="ml-2 text-sm font-medium">Details</span>
            </div>
            <div className={`w-16 h-0.5 ${currentStep === 'payment' || currentStep === 'confirmation' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center ${currentStep === 'payment' ? 'text-sod-red' : currentStep === 'confirmation' ? 'text-green-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === 'payment' ? 'bg-sod-red text-white' : currentStep === 'confirmation' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
                {currentStep === 'confirmation' ? <CheckCircle className="w-4 h-4" /> : '2'}
              </div>
              <span className="ml-2 text-sm font-medium">Payment</span>
            </div>
            <div className={`w-16 h-0.5 ${currentStep === 'confirmation' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center ${currentStep === 'confirmation' ? 'text-green-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === 'confirmation' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
                {currentStep === 'confirmation' ? <CheckCircle className="w-4 h-4" /> : '3'}
              </div>
              <span className="ml-2 text-sm font-medium">Confirmation</span>
            </div>
          </div>
        </div>
      </Section>

      {currentStep === 'details' && (
        <Section padding="lg" background="white">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Service Details */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <button
                    onClick={() => router.back()}
                    className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Services
                  </button>
                  <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
                  <p className="text-gray-600">{service.description}</p>
                </div>

                {/* Customer Information Form */}
                <Card className="mb-6">
                  <h2 className="text-xl font-semibold mb-4">Your Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Full Name *"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        error={formErrors.name}
                        placeholder="Your full name"
                      />
                      <Input
                        label="Email Address *"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        error={formErrors.email}
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        error={formErrors.phone}
                        placeholder="71234567"
                        helperText="Botswana phone number"
                      />
                      <Select
                        label="Preferred Contact Method *"
                        value={formData.contactPreference}
                        onChange={(e) => setFormData(prev => ({ ...prev, contactPreference: e.target.value }))}
                        options={CONTACT_METHODS}
                        error={formErrors.contactPreference}
                      />
                    </div>
                  </div>
                </Card>

                {/* Business Information */}
                <Card className="mb-6">
                  <h2 className="text-xl font-semibold mb-4">Business Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Business Name"
                        value={formData.businessName}
                        onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                        error={formErrors.businessName}
                        placeholder="Your business name"
                      />
                      <Select
                        label="Business Type"
                        value={formData.businessType}
                        onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                        options={BUSINESS_TYPES.map(type => ({ value: type, label: type }))}
                        error={formErrors.businessType}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Compliance Services Needed
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {COMPLIANCE_SERVICES.map((need) => (
                          <Checkbox
                            key={need}
                            label={need}
                            checked={formData.complianceNeeds.includes(need)}
                            onChange={(e) => handleComplianceNeedChange(need, e.target.checked)}
                          />
                        ))}
                      </div>
                      {formErrors.complianceNeeds && (
                        <p className="text-sm text-red-600 mt-1">{formErrors.complianceNeeds}</p>
                      )}
                    </div>

                    <Textarea
                      label="Additional Information"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      error={formErrors.message}
                      placeholder="Tell us more about your business and specific needs..."
                      rows={4}
                    />
                  </div>
                </Card>

                {/* Terms and Conditions */}
                <Card>
                  <div className="space-y-4">
                    <Checkbox
                      label="I agree to the Terms and Conditions and Privacy Policy"
                      checked={formData.agreeToTerms}
                      onChange={(e) => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
                      error={formErrors.agreeToTerms}
                    />
                    <div className="text-sm text-gray-600">
                      <p>By proceeding, you agree to:</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Our service terms and delivery timeline</li>
                        <li>Payment processing by our secure payment partners</li>
                        <li>Communication via your preferred contact method</li>
                        <li>Data processing for service delivery purposes</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-4">
                  <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{service.title}</h3>
                        <p className="text-sm text-gray-600">{service.serviceType}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">
                          {service.pricing.currency === 'BWP' ? 'P' : '$'}{service.pricing.basePrice.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">
                          {service.pricing.billingType === 'one-time' ? 'One-time' : service.pricing.billingType}
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-2">What's Included:</h4>
                      <ul className="space-y-1">
                        {service.features.slice(0, 4).map((feature, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {service.features.length > 4 && (
                          <li className="text-sm text-gray-500 ml-6">
                            +{service.features.length - 4} more features
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>Timeline: {service.timeline}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Shield className="w-4 h-4 mr-2" />
                        <span>100% Satisfaction Guarantee</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-sod-red">
                        {service.pricing.currency === 'BWP' ? 'P' : '$'}{service.pricing.basePrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={handleContinueToPayment}
                  >
                    Continue to Payment
                  </Button>

                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Shield className="w-4 h-4 mr-1" />
                        <span>Secure</span>
                      </div>
                      <div className="flex items-center">
                        <Award className="w-4 h-4 mr-1" />
                        <span>Guaranteed</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </Section>
      )}

      {currentStep === 'payment' && (
        <Section padding="lg" background="gray">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Complete Your Payment</h1>
              <p className="text-gray-600">
                Secure payment processing for {service.title}
              </p>
            </div>

            <PaymentForm
              amount={service.pricing.basePrice}
              currency={service.pricing.currency}
              serviceId={service.id}
              serviceTitle={service.title}
              clientInfo={{
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                businessName: formData.businessName,
                businessType: formData.businessType
              }}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />

            <div className="text-center mt-6">
              <button
                onClick={() => setCurrentStep('details')}
                className="text-gray-600 hover:text-gray-800 text-sm"
              >
                ← Back to Details
              </button>
            </div>
          </div>
        </Section>
      )}

      {currentStep === 'confirmation' && paymentResult && (
        <Section padding="lg" background="white">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h1 className="text-3xl font-bold mb-2 text-green-600">Payment Successful!</h1>
              <p className="text-gray-600">
                Thank you for choosing School of Dropouts. Your order has been confirmed.
              </p>
            </div>

            <Card className="text-left mb-8">
              <h2 className="text-xl font-semibold mb-4">Order Confirmation</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">{service.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Paid:</span>
                  <span className="font-medium">
                    {service.pricing.currency === 'BWP' ? 'P' : '$'}{service.pricing.basePrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment ID:</span>
                  <span className="font-mono text-sm">{paymentResult.paymentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer:</span>
                  <span className="font-medium">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{formData.email}</span>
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
                  <Clock className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Service completion timeline: {service.timeline}</span>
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
      )}
    </>
  );
}