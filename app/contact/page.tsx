// Contact page with multiple contact options and forms

'use client'

import { Section, Container, Card } from '@/components';
import ContactForm from '@/components/ContactForm';
import { MapPin, Clock, Phone, Mail, MessageCircle, Users, Award, Shield } from 'lucide-react';
import { COMPANY_INFO } from '@/utils/constants';

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <Section padding="lg" background="white">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in Touch with
            <span className="text-sod-red"> School of Dropouts</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Ready to start your business journey? We're here to help you navigate 
            compliance, growth, and everything in between. Let's build something amazing together.
          </p>
        </div>
      </Section>

      {/* Contact Methods */}
      <Section padding="lg" background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose How to Connect</h2>
          <p className="text-lg text-gray-600">
            Multiple ways to reach us - pick what works best for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <p className="text-gray-600 mb-4">
              Get instant responses to your questions. Perfect for quick inquiries and immediate support.
            </p>
            <div className="space-y-2 mb-4">
              <div className="text-sm text-gray-500">Response time: Instant</div>
              <div className="font-medium">{COMPANY_INFO.whatsapp}</div>
            </div>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
                Start WhatsApp Chat
              </button>
            </a>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-blue-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Phone Call</h3>
            <p className="text-gray-600 mb-4">
              Speak directly with our experts for detailed consultations and personalized advice.
            </p>
            <div className="space-y-2 mb-4">
              <div className="text-sm text-gray-500">Available: Mon-Fri 8AM-6PM</div>
              <div className="font-medium">{COMPANY_INFO.phone}</div>
            </div>
            <a href={`tel:${COMPANY_INFO.phone}`}>
              <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                Call Now
              </button>
            </a>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="bg-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-600 mb-4">
              Send detailed inquiries and receive comprehensive responses within 24 hours.
            </p>
            <div className="space-y-2 mb-4">
              <div className="text-sm text-gray-500">Response time: Within 24 hours</div>
              <div className="font-medium">{COMPANY_INFO.email}</div>
            </div>
            <a href={`mailto:${COMPANY_INFO.email}`}>
              <button className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                Send Email
              </button>
            </a>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <ContactForm
            title="Send Us a Message"
            description="Fill out the form below and we'll get back to you within 24 hours with detailed answers to your questions."
            showBusinessFields={true}
            showComplianceNeeds={true}
            source="contact_form"
          />
        </div>
      </Section>

      {/* Company Information */}
      <Section padding="lg" background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Company Details */}
          <div>
            <h2 className="text-3xl font-bold mb-6">About School of Dropouts</h2>
            <p className="text-gray-600 mb-6">
              We're not your typical consultancy. We work with entrepreneurs who think different, 
              move fast, and aren't afraid to break rules. Based in Botswana, we help businesses 
              navigate compliance, scale operations, and achieve their growth goals.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-sod-red mr-3 mt-1" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-gray-600">{COMPANY_INFO.address}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-sod-red mr-3 mt-1" />
                <div>
                  <div className="font-medium">Business Hours</div>
                  <div className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM (CAT)</div>
                  <div className="text-gray-600">Saturday: 9:00 AM - 2:00 PM (CAT)</div>
                  <div className="text-gray-600">Sunday: Closed</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Users className="w-8 h-8 text-sod-red mx-auto mb-2" />
                <div className="font-semibold">500+</div>
                <div className="text-sm text-gray-600">Businesses Helped</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Award className="w-8 h-8 text-sod-red mx-auto mb-2" />
                <div className="font-semibold">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Shield className="w-8 h-8 text-sod-red mx-auto mb-2" />
                <div className="font-semibold">100%</div>
                <div className="text-sm text-gray-600">Satisfaction Guarantee</div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  question: "How quickly do you respond to inquiries?",
                  answer: "We respond to WhatsApp messages instantly during business hours, phone calls immediately, and emails within 24 hours."
                },
                {
                  question: "Do you work with businesses outside Botswana?",
                  answer: "While we specialize in Botswana compliance and regulations, we can provide guidance for businesses looking to enter the Botswana market."
                },
                {
                  question: "What's your consultation process?",
                  answer: "We start with understanding your needs, provide a detailed proposal, and then work with you step-by-step to achieve your business goals."
                },
                {
                  question: "Do you offer payment plans?",
                  answer: "Yes, we offer flexible payment options for larger projects. Contact us to discuss what works best for your situation."
                }
              ].map((faq, index) => (
                <Card key={index} className="p-4">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Emergency Contact */}
      <Section padding="md" background="gray">
        <div className="bg-sod-red text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Urgent Help?</h2>
          <p className="mb-6">
            For urgent business compliance issues or time-sensitive matters, 
            contact us immediately via WhatsApp for the fastest response.
          </p>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}?text=URGENT: I need immediate assistance with`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-sod-red px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Emergency WhatsApp
          </a>
        </div>
      </Section>
    </>
  );
}