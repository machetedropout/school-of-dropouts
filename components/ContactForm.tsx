// Reusable contact form component

'use client'

import { useState } from 'react';
import { Button, Input, Select, Textarea, Checkbox, Card, LoadingSpinner } from '@/components/ui';
import { BUSINESS_TYPES, COMPLIANCE_SERVICES, CONTACT_METHODS } from '@/utils/constants';
import { CheckCircle, AlertCircle, Phone, Mail, MessageCircle } from 'lucide-react';

interface ContactFormProps {
  title?: string;
  description?: string;
  source?: 'contact_form' | 'service_inquiry' | 'consultation_request';
  serviceId?: string;
  showBusinessFields?: boolean;
  showComplianceNeeds?: boolean;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  className?: string;
}

export default function ContactForm({
  title = 'Get in Touch',
  description = 'Send us a message and we\'ll get back to you within 24 hours.',
  source = 'contact_form',
  serviceId,
  showBusinessFields = false,
  showComplianceNeeds = false,
  onSuccess,
  onError,
  className = ''
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    message: '',
    contactPreference: 'email',
    complianceNeeds: [] as string[]
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleComplianceNeedChange = (need: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      complianceNeeds: checked 
        ? [...prev.complianceNeeds, need]
        : prev.complianceNeeds.filter(n => n !== need)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormErrors({});
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source,
          serviceId
        }),
      });

      const result = await response.json();

      if (!result.success) {
        if (result.details) {
          // Handle validation errors
          const errorMap: Record<string, string> = {};
          result.details.forEach((error: any) => {
            errorMap[error.field] = error.message;
          });
          setFormErrors(errorMap);
        } else {
          throw new Error(result.error || 'Submission failed');
        }
        return;
      }

      // Success
      setSubmitStatus('success');
      setSubmitMessage(result.message);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessName: '',
        businessType: '',
        message: '',
        contactPreference: 'email',
        complianceNeeds: []
      });

      if (onSuccess) {
        onSuccess(result);
      }

    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
      setSubmitMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      
      if (onError) {
        onError(error instanceof Error ? error.message : 'Submission failed');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <Card className={`text-center ${className}`}>
        <div className="mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-green-600">Message Sent!</h3>
          <p className="text-gray-600">{submitMessage}</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-800 mb-2">What happens next:</h4>
          <ul className="text-sm text-blue-700 space-y-1 text-left">
            <li>✅ We'll review your message within 2 hours</li>
            <li>✅ Our team will contact you within 24 hours</li>
            <li>✅ We'll provide detailed answers to your questions</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="primary"
            onClick={() => setSubmitStatus('idle')}
          >
            Send Another Message
          </Button>
          <a href="https://wa.me/26771234567" target="_blank" rel="noopener noreferrer">
            <Button variant="secondary">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Us
            </Button>
          </a>
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
            <span className="text-red-700">{submitMessage}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name *"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            error={formErrors.name}
            placeholder="Your full name"
            required
          />
          <Input
            label="Email Address *"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            error={formErrors.email}
            placeholder="your@email.com"
            required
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
            required
          />
        </div>

        {/* Business Information */}
        {showBusinessFields && (
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Business Information</h3>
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
          </div>
        )}

        {/* Compliance Needs */}
        {showComplianceNeeds && (
          <div className="border-t pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Services You're Interested In
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {COMPLIANCE_SERVICES.map((service) => (
                <Checkbox
                  key={service}
                  label={service}
                  checked={formData.complianceNeeds.includes(service)}
                  onChange={(e) => handleComplianceNeedChange(service, e.target.checked)}
                />
              ))}
            </div>
            {formErrors.complianceNeeds && (
              <p className="text-sm text-red-600 mt-1">{formErrors.complianceNeeds}</p>
            )}
          </div>
        )}

        {/* Message */}
        <Textarea
          label="Message *"
          value={formData.message}
          onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
          error={formErrors.message}
          placeholder="Tell us about your business needs, questions, or how we can help you..."
          rows={5}
          required
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isSubmitting}
          isLoading={isSubmitting}
        >
          {isSubmitting ? 'Sending Message...' : 'Send Message'}
        </Button>
      </form>

      {/* Alternative Contact Methods */}
      <div className="mt-8 pt-6 border-t">
        <h3 className="text-lg font-semibold mb-4">Or contact us directly:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="https://wa.me/26771234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-green-500 mr-3" />
            <div>
              <div className="font-medium">WhatsApp</div>
              <div className="text-sm text-gray-600">Instant response</div>
            </div>
          </a>
          
          <a
            href="tel:+26771234567"
            className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <Phone className="w-5 h-5 text-blue-500 mr-3" />
            <div>
              <div className="font-medium">Call Us</div>
              <div className="text-sm text-gray-600">+267 71 234 567</div>
            </div>
          </a>
          
          <a
            href="mailto:hello@schoolofdropouts.com"
            className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
          >
            <Mail className="w-5 h-5 text-purple-500 mr-3" />
            <div>
              <div className="font-medium">Email</div>
              <div className="text-sm text-gray-600">24hr response</div>
            </div>
          </a>
        </div>
      </div>
    </Card>
  );
}