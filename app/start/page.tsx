// Start services page - Business registration and compliance services

'use client'

import { useState } from 'react';
import { Section, Container, ServiceCard, Button, Card, Input, Select, Textarea, Checkbox } from '@/components';
import { START_SERVICES } from '@/utils/services';
import { BUSINESS_TYPES, COMPLIANCE_SERVICES, CONTACT_METHODS, COMPANY_INFO } from '@/utils/constants';
import { validateContactForm, validateBusinessInfo } from '@/utils/validation';
import { Building, CheckCircle, Clock, Users, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';

export default function StartPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    complianceNeeds: [] as string[],
    message: '',
    contactPreference: 'email'
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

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

    // Validate form
    const contactErrors = validateContactForm(formData);
    const businessErrors = validateBusinessInfo(formData);
    const allErrors = [...contactErrors, ...businessErrors];

    if (allErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      allErrors.forEach(error => {
        errorMap[error.field] = error.message;
      });
      setFormErrors(errorMap);
      setIsSubmitting(false);
      return;
    }

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Thank you! We\'ll contact you within 24 hours to discuss your compliance needs.');
      setShowContactForm(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessName: '',
        businessType: '',
        complianceNeeds: [],
        message: '',
        contactPreference: 'email'
      });
    } catch (error) {
      alert('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedServicesData = START_SERVICES.filter(service => selectedServices.includes(service.id));
  const totalPrice = selectedServicesData.reduce((sum, service) => sum + service.pricing.basePrice, 0);
  return (
    <>
      {/* Hero Section */}
      <Section padding="lg" background="white">
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-green-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Building className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your Business in Botswana
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Complete business registration and compliance services to get your company legally established. 
            From CIPA registration to PPRA tendering codes, we handle all the paperwork so you can focus on building.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              onClick={() => setShowContactForm(true)}
            >
              Get Free Consultation
            </Button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </Section>

      {/* Service Selection */}
      <Section padding="lg" background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Services</h2>
          <p className="text-lg text-gray-600">
            Select the compliance services you need. We'll handle everything from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {START_SERVICES.map((service) => (
            <div key={service.id} className="relative">
              <ServiceCard 
                service={service}
                showCTA={false}
                className={`transition-all duration-200 ${
                  selectedServices.includes(service.id) 
                    ? 'ring-2 ring-sod-red bg-red-50' 
                    : 'hover:shadow-lg'
                }`}
              />
              <div className="absolute top-4 right-4">
                <Checkbox
                  checked={selectedServices.includes(service.id)}
                  onChange={(e) => handleServiceSelect(service.id)}
                  className="w-6 h-6"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Selected Services Summary */}
        {selectedServices.length > 0 && (
          <Card className="bg-sod-red text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Selected Services</h3>
                <ul className="space-y-1">
                  {selectedServicesData.map((service) => (
                    <li key={service.id} className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {service.title} - P{service.pricing.basePrice.toLocaleString()}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-2xl font-bold">
                  Total: P{totalPrice.toLocaleString()}
                </div>
                <Button 
                  variant="secondary" 
                  className="mt-2 bg-white text-sod-red hover:bg-gray-100"
                  onClick={() => setShowContactForm(true)}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </Card>
        )}
      </Section>

      {/* Process Overview */}
      <Section padding="lg" background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-gray-600">
            Our streamlined process gets your business compliant quickly and efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: "1",
              title: "Consultation",
              description: "We discuss your business needs and compliance requirements",
              icon: <Users className="w-8 h-8" />
            },
            {
              step: "2", 
              title: "Documentation",
              description: "We prepare all necessary documents and applications",
              icon: <Building className="w-8 h-8" />
            },
            {
              step: "3",
              title: "Submission",
              description: "We submit applications to relevant authorities on your behalf",
              icon: <CheckCircle className="w-8 h-8" />
            },
            {
              step: "4",
              title: "Completion",
              description: "You receive all certificates and documentation",
              icon: <Clock className="w-8 h-8" />
            }
          ].map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-sod-red text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                {step.icon}
              </div>
              <div className="bg-sod-yellow text-sod-black w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                {step.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Get Your Free Consultation</h2>
                <button 
                  onClick={() => setShowContactForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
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
                    Compliance Services Needed *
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

                <Textarea
                  label="Additional Information"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  error={formErrors.message}
                  placeholder="Tell us more about your business and specific needs..."
                  rows={4}
                />

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="flex-1"
                    isLoading={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Get Free Consultation'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowContactForm(false)}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Contact Options */}
      <Section padding="lg" background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600">
            Choose how you'd like to connect with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">WhatsApp Chat</h3>
            <p className="text-gray-600 mb-4">
              Get instant answers to your questions and start the process immediately.
            </p>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" className="w-full">
                Chat Now
              </Button>
            </a>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-blue-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Phone Consultation</h3>
            <p className="text-gray-600 mb-4">
              Speak directly with our compliance experts for detailed guidance.
            </p>
            <a href={`tel:${COMPANY_INFO.phone}`}>
              <Button variant="primary" className="w-full">
                Call Now
              </Button>
            </a>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email Consultation</h3>
            <p className="text-gray-600 mb-4">
              Send us your requirements and get a detailed response within 24 hours.
            </p>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => setShowContactForm(true)}
            >
              Send Details
            </Button>
          </Card>
        </div>
      </Section>
    </>
  );
}