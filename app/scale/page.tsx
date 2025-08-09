// Scale services page - Marketing and funding support

'use client'

import { useState } from 'react';
import { Section, Container, ServiceCard, Button, Card, Input, Select, Textarea, Checkbox } from '@/components';
import { SCALE_SERVICES } from '@/utils/services';
import { BUSINESS_TYPES, CONTACT_METHODS, COMPANY_INFO } from '@/utils/constants';
import { validateContactForm, validateBusinessInfo } from '@/utils/validation';
import { Rocket, TrendingUp, DollarSign, BarChart3, Users, Phone, Mail, MessageCircle, CheckCircle, Calendar, Target } from 'lucide-react';

export default function ScalePage() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [showConsultationForm, setShowConsultationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    currentRevenue: '',
    employeeCount: '',
    businessAge: '',
    currentChallenges: [] as string[],
    growthGoals: [] as string[],
    marketingBudget: '',
    fundingNeeds: '',
    message: '',
    contactPreference: 'email',
    preferredDate: '',
    preferredTime: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const businessChallenges = [
    'Low online visibility',
    'Limited customer acquisition',
    'Inconsistent revenue',
    'Need working capital',
    'Lack of marketing strategy',
    'Competition pressure',
    'Scaling operations',
    'Team expansion'
  ];

  const growthGoals = [
    'Increase online sales',
    'Expand to new markets',
    'Launch new products/services',
    'Secure funding for growth',
    'Build brand awareness',
    'Improve customer retention',
    'Streamline operations',
    'Hire more staff'
  ];

  const revenueRanges = [
    { value: '0-50k', label: 'P0 - P50,000' },
    { value: '50k-200k', label: 'P50,000 - P200,000' },
    { value: '200k-500k', label: 'P200,000 - P500,000' },
    { value: '500k-1m', label: 'P500,000 - P1,000,000' },
    { value: '1m+', label: 'P1,000,000+' }
  ];

  const employeeCounts = [
    { value: '1', label: 'Just me' },
    { value: '2-5', label: '2-5 employees' },
    { value: '6-20', label: '6-20 employees' },
    { value: '21-50', label: '21-50 employees' },
    { value: '50+', label: '50+ employees' }
  ];

  const businessAges = [
    { value: 'startup', label: 'Startup (0-1 year)' },
    { value: 'early', label: 'Early stage (1-3 years)' },
    { value: 'growth', label: 'Growth stage (3-5 years)' },
    { value: 'established', label: 'Established (5+ years)' }
  ];

  const budgetRanges = [
    { value: '5k-20k', label: 'P5,000 - P20,000' },
    { value: '20k-50k', label: 'P20,000 - P50,000' },
    { value: '50k-100k', label: 'P50,000 - P100,000' },
    { value: '100k+', label: 'P100,000+' }
  ];

  const handleChallengeChange = (challenge: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      currentChallenges: checked 
        ? [...prev.currentChallenges, challenge]
        : prev.currentChallenges.filter(c => c !== challenge)
    }));
  };

  const handleGoalChange = (goal: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      growthGoals: checked 
        ? [...prev.growthGoals, goal]
        : prev.growthGoals.filter(g => g !== goal)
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
      alert('Thank you! We\'ll contact you within 24 hours to discuss your growth strategy.');
      setShowConsultationForm(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessName: '',
        businessType: '',
        currentRevenue: '',
        employeeCount: '',
        businessAge: '',
        currentChallenges: [],
        growthGoals: [],
        marketingBudget: '',
        fundingNeeds: '',
        message: '',
        contactPreference: 'email',
        preferredDate: '',
        preferredTime: ''
      });
    } catch (error) {
      alert('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <Section padding="lg" background="white">
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-blue-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Rocket className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Scale Your Business to New Heights
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Professional marketing and funding support to help your established business grow. 
            From digital marketing strategies to funding applications, we help you reach your growth goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              onClick={() => setShowConsultationForm(true)}
            >
              Get Growth Strategy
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

      {/* Services Overview */}
      <Section padding="lg" background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Scale Services</h2>
          <p className="text-lg text-gray-600">
            Comprehensive solutions to accelerate your business growth
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {SCALE_SERVICES.map((service) => (
            <ServiceCard 
              key={service.id}
              service={service}
              showCTA={true}
              ctaText="Request Audit"
              ctaLink="#"
              className="h-full"
            />
          ))}
        </div>

        {/* Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="text-center">
            <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Digital Marketing</h3>
            <ul className="text-left space-y-2 mb-6">
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Marketing audit and strategy
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Social media management
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Content creation and campaigns
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Performance tracking and optimization
              </li>
            </ul>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => {
                setSelectedService('marketing');
                setShowConsultationForm(true);
              }}
            >
              Get Marketing Audit
            </Button>
          </Card>

          <Card className="text-center">
            <div className="bg-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Funding Support</h3>
            <ul className="text-left space-y-2 mb-6">
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Business plan development
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Financial projections and modeling
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Grant and loan applications
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Investor pitch preparation
              </li>
            </ul>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => {
                setSelectedService('funding');
                setShowConsultationForm(true);
              }}
            >
              Get Funding Support
            </Button>
          </Card>
        </div>
      </Section>

      {/* Success Metrics */}
      <Section padding="lg" background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Proven Results</h2>
          <p className="text-lg text-gray-600">
            Real growth metrics from businesses we've helped scale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              metric: "300%",
              label: "Average Revenue Growth",
              icon: <BarChart3 className="w-8 h-8" />
            },
            {
              metric: "P2.5M",
              label: "Total Funding Secured",
              icon: <DollarSign className="w-8 h-8" />
            },
            {
              metric: "150+",
              label: "Businesses Scaled",
              icon: <Target className="w-8 h-8" />
            },
            {
              metric: "95%",
              label: "Client Satisfaction",
              icon: <Users className="w-8 h-8" />
            }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-sod-red text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-sod-red mb-2">{stat.metric}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Consultation Form Modal */}
      {showConsultationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  {selectedService === 'marketing' ? 'Marketing Strategy Consultation' : 
                   selectedService === 'funding' ? 'Funding Support Consultation' : 
                   'Growth Strategy Consultation'}
                </h2>
                <button 
                  onClick={() => setShowConsultationForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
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
                    <Input
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      error={formErrors.phone}
                      placeholder="71234567"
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

                {/* Business Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Business Name *"
                      value={formData.businessName}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                      error={formErrors.businessName}
                      placeholder="Your business name"
                    />
                    <Select
                      label="Business Type *"
                      value={formData.businessType}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                      options={BUSINESS_TYPES.map(type => ({ value: type, label: type }))}
                      error={formErrors.businessType}
                    />
                    <Select
                      label="Annual Revenue"
                      value={formData.currentRevenue}
                      onChange={(e) => setFormData(prev => ({ ...prev, currentRevenue: e.target.value }))}
                      options={revenueRanges}
                    />
                    <Select
                      label="Number of Employees"
                      value={formData.employeeCount}
                      onChange={(e) => setFormData(prev => ({ ...prev, employeeCount: e.target.value }))}
                      options={employeeCounts}
                    />
                    <Select
                      label="Business Age"
                      value={formData.businessAge}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessAge: e.target.value }))}
                      options={businessAges}
                    />
                    <Select
                      label="Marketing Budget"
                      value={formData.marketingBudget}
                      onChange={(e) => setFormData(prev => ({ ...prev, marketingBudget: e.target.value }))}
                      options={budgetRanges}
                    />
                  </div>
                </div>

                {/* Current Challenges */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Current Business Challenges
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {businessChallenges.map((challenge) => (
                      <Checkbox
                        key={challenge}
                        label={challenge}
                        checked={formData.currentChallenges.includes(challenge)}
                        onChange={(e) => handleChallengeChange(challenge, e.target.checked)}
                      />
                    ))}
                  </div>
                </div>

                {/* Growth Goals */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Growth Goals
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {growthGoals.map((goal) => (
                      <Checkbox
                        key={goal}
                        label={goal}
                        checked={formData.growthGoals.includes(goal)}
                        onChange={(e) => handleGoalChange(goal, e.target.checked)}
                      />
                    ))}
                  </div>
                </div>

                {/* Funding Needs */}
                <Input
                  label="Funding Requirements"
                  value={formData.fundingNeeds}
                  onChange={(e) => setFormData(prev => ({ ...prev, fundingNeeds: e.target.value }))}
                  placeholder="e.g., P500,000 for equipment and working capital"
                  helperText="Optional: Specify funding amount and purpose"
                />

                {/* Consultation Scheduling */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Schedule Consultation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Preferred Date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))}
                    />
                    <Select
                      label="Preferred Time"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, preferredTime: e.target.value }))}
                      options={[
                        { value: 'morning', label: 'Morning (9AM - 12PM)' },
                        { value: 'afternoon', label: 'Afternoon (12PM - 5PM)' },
                        { value: 'evening', label: 'Evening (5PM - 7PM)' }
                      ]}
                    />
                  </div>
                </div>

                <Textarea
                  label="Additional Information"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  error={formErrors.message}
                  placeholder="Tell us more about your business goals and specific needs..."
                  rows={4}
                />

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="flex-1"
                    isLoading={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Schedule Consultation'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowConsultationForm(false)}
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
          <h2 className="text-3xl font-bold mb-4">Ready to Scale Your Business?</h2>
          <p className="text-lg text-gray-600">
            Choose how you'd like to start your growth journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Quick WhatsApp Chat</h3>
            <p className="text-gray-600 mb-4">
              Get immediate answers about our marketing and funding services.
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
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Strategy Session</h3>
            <p className="text-gray-600 mb-4">
              Book a detailed consultation to discuss your growth strategy.
            </p>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => setShowConsultationForm(true)}
            >
              Book Session
            </Button>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Phone Consultation</h3>
            <p className="text-gray-600 mb-4">
              Speak directly with our growth experts for immediate guidance.
            </p>
            <a href={`tel:${COMPANY_INFO.phone}`}>
              <Button variant="primary" className="w-full">
                Call Now
              </Button>
            </a>
          </Card>
        </div>
      </Section>
    </>
  );
}