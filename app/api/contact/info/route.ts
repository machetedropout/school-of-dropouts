// API route for retrieving contact information

import { NextRequest, NextResponse } from 'next/server';
import { getContactInfo, generateWhatsAppLink, generateEmailLink, generatePhoneLink } from '@/lib/communications/contact-manager';
import { COMPANY_INFO } from '@/utils/constants';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeLinks = searchParams.get('includeLinks') === 'true';
    const message = searchParams.get('message') || '';

    const contactInfo = getContactInfo();

    const response = {
      ...contactInfo,
      ...(includeLinks && {
        links: {
          whatsapp: generateWhatsAppLink(COMPANY_INFO.whatsapp, message),
          email: generateEmailLink(COMPANY_INFO.email, 'Inquiry from website', message),
          phone: generatePhoneLink(COMPANY_INFO.phone)
        }
      })
    };

    return NextResponse.json({
      success: true,
      data: response
    });

  } catch (error) {
    console.error('Contact info API error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to retrieve contact information'
    }, { status: 500 });
  }
}