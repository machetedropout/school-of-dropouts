// Custom 404 page with helpful navigation

import Link from 'next/link';
import { Button, Card, Section } from '@/components';
import { Home, Search, MessageCircle, ArrowLeft } from 'lucide-react';
import { COMPANY_INFO } from '@/utils/constants';

export default function NotFound() {
  const popularPages = [
    { name: 'Start Services', href: '/start', description: 'Business registration and compliance' },
    { name: 'Scale Services', href: '/scale', description: 'Marketing and funding support' },
    { name: 'Resources', href: '/resources', description: 'Free guides and tutorials' },
    { name: 'Contact Us', href: '/contact', description: 'Get in touch with our team' }
  ];

  const commonSearches = [
    'CIPA registration',
    'BURS tax setup',
    'Trading license',
    'Digital marketing',
    'Business funding',
    'Export guide'
  ];

  return (
    <Section padding="xl" background="white">
      <div className="max-w-4xl mx-auto text-center">
        {/* 404 Header */}
        <div className="mb-12">
          <div className="text-8xl sm:text-9xl font-bold text-sod-red mb-4">
            404
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sorry, we couldn't find the page you're looking for. 
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <Link href="/">
            <Button variant="primary" className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>

          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}?text=I'm looking for something on your website but can't find it`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" className="w-full">
              <MessageCircle className="w-4 h-4 mr-2" />
              Get Help
            </Button>
          </a>
        </div>

        {/* Popular Pages */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Popular Pages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularPages.map((page) => (
              <Link key={page.href} href={page.href}>
                <Card className="text-left hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <h3 className="font-semibold text-lg mb-2">{page.name}</h3>
                  <p className="text-gray-600 text-sm">{page.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Common Searches */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            What are you looking for?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {commonSearches.map((search) => (
              <Link
                key={search}
                href={`/resources?search=${encodeURIComponent(search)}`}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
              >
                {search}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <Card className="bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Still can't find what you're looking for?
          </h2>
          <p className="text-gray-600 mb-6">
            Our team is here to help. Contact us and we'll point you in the right direction.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-green-500 mr-2" />
              <span className="font-medium">WhatsApp</span>
            </a>
            
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <span className="font-medium">{COMPANY_INFO.phone}</span>
            </a>
            
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
            >
              <span className="font-medium">{COMPANY_INFO.email}</span>
            </a>
          </div>
        </Card>

        {/* SEO and Analytics */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            If you believe this is an error, please{' '}
            <a 
              href={`mailto:${COMPANY_INFO.email}?subject=404 Error Report&body=I found a broken link: ${typeof window !== 'undefined' ? window.location.href : ''}`}
              className="text-sod-red hover:underline"
            >
              report it to us
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}