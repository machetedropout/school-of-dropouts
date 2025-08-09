// ServiceCard component for displaying service information

import Link from 'next/link';
import { Service } from '@/types';
import { ServiceModel } from '@/models';
import { Button, Card } from '@/components/ui';
import { CheckCircle, Clock, Users } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  showCTA?: boolean;
  ctaText?: string;
  ctaLink?: string;
  className?: string;
}

export default function ServiceCard({ 
  service, 
  showCTA = true, 
  ctaText = 'Get Started',
  ctaLink,
  className = '' 
}: ServiceCardProps) {
  const serviceModel = new ServiceModel(service);
  const defaultCtaLink = ctaLink || `/checkout/${service.id}`;

  return (
    <Card className={`h-full flex flex-col ${className}`} hover>
      <div className="flex-1">
        {/* Service Header */}
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg sm:text-xl font-semibold text-sod-black line-clamp-2 flex-1">
              {service.title}
            </h3>
            <div className="ml-2 flex-shrink-0">
              <span className="inline-flex items-center px-2 py-1 sm:px-2.5 sm:py-0.5 rounded-full text-xs font-medium bg-sod-yellow text-sod-black">
                {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
              </span>
            </div>
          </div>
          <p className="text-gray-600 text-sm line-clamp-3">
            {service.description}
          </p>
        </div>

        {/* Pricing */}
        <div className="mb-4">
          <div className="text-xl sm:text-2xl font-bold text-sod-red">
            {serviceModel.getFormattedPrice()}
          </div>
          <div className="text-xs sm:text-sm text-gray-500">
            {service.pricing.billingType === 'one-time' ? 'One-time payment' : 
             service.pricing.billingType === 'monthly' ? 'Per month' : 'Custom billing'}
          </div>
        </div>

        {/* Timeline */}
        <div className="flex items-center mb-4 text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          <span>{service.timeline}</span>
        </div>

        {/* Features */}
        <div className="mb-4">
          <h4 className="font-medium text-sod-black mb-2">What's included:</h4>
          <ul className="space-y-1">
            {service.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{feature}</span>
              </li>
            ))}
            {service.features.length > 3 && (
              <li className="text-sm text-gray-500 ml-6">
                +{service.features.length - 3} more features
              </li>
            )}
          </ul>
        </div>

        {/* Requirements indicator */}
        {service.requirements.length > 0 && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center text-sm text-blue-700">
              <Users className="w-4 h-4 mr-2" />
              <span className="font-medium">Requirements needed</span>
            </div>
            <p className="text-xs text-blue-600 mt-1">
              {service.requirements.length} item{service.requirements.length !== 1 ? 's' : ''} required to get started
            </p>
          </div>
        )}
      </div>

      {/* CTA Button */}
      {showCTA && serviceModel.isAvailable() && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Link href={defaultCtaLink} className="block">
            <Button variant="primary" className="w-full">
              {ctaText}
            </Button>
          </Link>
        </div>
      )}

      {/* Unavailable state */}
      {showCTA && !serviceModel.isAvailable() && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button variant="outline" className="w-full" disabled>
            Currently Unavailable
          </Button>
        </div>
      )}
    </Card>
  );
}