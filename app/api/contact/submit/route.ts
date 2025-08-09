// API route for handling contact form submissions

import { NextRequest, NextResponse } from 'next/server';
import { submitContactForm, ContactSubmission } from '@/lib/communications/contact-manager';
import { validateContactForm, validateBusinessInfo } from '@/utils/validation';
// import { withContactSecurity } from '@/lib/security/middleware';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const contactErrors = validateContactForm(body);
    
    // Validate business info if provided
    let businessErrors: any[] = [];
    if (body.businessName || body.businessType) {
      businessErrors = validateBusinessInfo(body);
    }
    
    const allErrors = [...contactErrors, ...businessErrors];
    
    if (allErrors.length > 0) {
      return NextResponse.json({
        success: false,
        error: 'Validation failed',
        details: allErrors
      }, { status: 400 });
    }

    // Prepare contact submission
    const submission: ContactSubmission = {
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      businessName: body.businessName || '',
      businessType: body.businessType || '',
      message: body.message,
      contactPreference: body.contactPreference || 'email',
      complianceNeeds: body.complianceNeeds || [],
      source: body.source || 'contact_form',
      serviceId: body.serviceId
    };

    // Submit contact form
    const result = await submitContactForm(submission);

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.message
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: result.message,
      contactId: result.contactId,
      clientId: result.clientId,
      nextSteps: result.nextSteps
    });

  } catch (error) {
    console.error('Contact form API error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
};

// export const POST = withContactSecurity(handler);

export async function GET() {
  return NextResponse.json({
    message: 'Contact form submission endpoint',
    methods: ['POST'],
    fields: {
      required: ['name', 'email', 'message'],
      optional: ['phone', 'businessName', 'businessType', 'contactPreference', 'complianceNeeds', 'source', 'serviceId']
    }
  });
}