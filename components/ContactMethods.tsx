// Reusable contact methods component

import { Phone, Mail, MessageCircle, Clock, MapPin } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { COMPANY_INFO } from '@/utils/constants';

interface ContactMethodsProps {
  layout?: 'horizontal' | 'vertical' | 'grid';
  showBusinessHours?: boolean;
  showAddress?: boolean;
  showDescription?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ContactMethods({
  layout = 'grid',
  showBusinessHours = false,
  showAddress = false,
  showDescription = true,
  className = '',
  size = 'md'
}: ContactMethodsProps) {
  const contactMethods = [
    {
      icon: MessageCircle,
      name: 'WhatsApp',
      value: COMPANY_INFO.whatsapp,
      description: 'Instant response during business hours',
      href: `https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`,
      color: 'text-green-500',
      bgColor: 'bg-green-50 hover:bg-green-100',
      borderColor: 'border-green-200'
    },
    {
      icon: Phone,
      name: 'Phone',
      value: COMPANY_INFO.phone,
      description: 'Direct line to our experts',
      href: `tel:${COMPANY_INFO.phone}`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      borderColor: 'border-blue-200'
    },
    {
      icon: Mail,
      name: 'Email',
      value: COMPANY_INFO.email,
      description: 'Detailed responses within 24 hours',
      href: `mailto:${COMPANY_INFO.email}`,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      borderColor: 'border-purple-200'
    }
  ];

  const sizeClasses = {
    sm: {
      icon: 'w-4 h-4',
      text: 'text-sm',
      padding: 'p-3'
    },
    md: {
      icon: 'w-5 h-5',
      text: 'text-base',
      padding: 'p-4'
    },
    lg: {
      icon: 'w-6 h-6',
      text: 'text-lg',
      padding: 'p-6'
    }
  };

  const layoutClasses = {
    horizontal: 'flex flex-wrap gap-4',
    vertical: 'flex flex-col gap-4',
    grid: 'grid grid-cols-1 md:grid-cols-3 gap-4'
  };

  return (
    <div className={className}>
      <div className={layoutClasses[layout]}>
        {contactMethods.map((method) => {
          const IconComponent = method.icon;
          
          return (
            <a
              key={method.name}
              href={method.href}
              target={method.name === 'WhatsApp' ? '_blank' : undefined}
              rel={method.name === 'WhatsApp' ? 'noopener noreferrer' : undefined}
              className={`
                block border rounded-lg transition-all duration-200 hover:shadow-md
                ${method.bgColor} ${method.borderColor}
                ${sizeClasses[size].padding}
              `}
            >
              <div className="flex items-center">
                <div className={`${method.color} mr-3 flex-shrink-0`}>
                  <IconComponent className={sizeClasses[size].icon} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold ${sizeClasses[size].text}`}>
                    {method.name}
                  </div>
                  <div className={`text-gray-600 ${size === 'sm' ? 'text-xs' : 'text-sm'} truncate`}>
                    {method.value}
                  </div>
                  {showDescription && (
                    <div className={`text-gray-500 ${size === 'sm' ? 'text-xs' : 'text-sm'} mt-1`}>
                      {method.description}
                    </div>
                  )}
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Additional Information */}
      {(showBusinessHours || showAddress) && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {showBusinessHours && (
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">Business Hours</div>
                  <div className="text-sm text-gray-600">
                    <div>Monday - Friday: 8:00 AM - 6:00 PM</div>
                    <div>Saturday: 9:00 AM - 2:00 PM</div>
                    <div>Sunday: Closed</div>
                    <div className="text-xs text-gray-500 mt-1">(Central Africa Time)</div>
                  </div>
                </div>
              </div>
            )}

            {showAddress && (
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">Location</div>
                  <div className="text-sm text-gray-600">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}