// API route for service onboarding initiation

import { NextRequest, NextResponse } from 'next/server';
import { initiateServiceOnboarding } from '@/lib/communications/contact-manager';
import { getServiceById } from '@/utils/services';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.clientEmail || !body.clientName || !body.serviceId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields: clientEmail, clientName, serviceId' 
        },
        { status: 400 }
      );
    }

    // Get service details
    const service = getServiceById(body.serviceId);
    if (!service) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Service not found' 
        },
        { status: 404 }
      );
    }

    // Initiate onboarding
    const result = await initiateServiceOnboarding(
      body.clientEmail,
      body.clientName,
      service.id,
      service.title,
      service.requirements,
      service.timeline
    );

    if (!result.success) {
      return NextResponse.json(
        { 
          success: false, 
          error: result.message 
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: result.message,
      nextSteps: result.nextSteps
    });

  } catch (error) {
    console.error('Service onboarding error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}