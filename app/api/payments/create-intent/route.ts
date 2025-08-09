// API route for creating payment intents

import { NextRequest, NextResponse } from 'next/server';
import { processPayment, PaymentRequest } from '@/lib/payments/payment-processor';
import { validatePaymentData } from '@/utils/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request data
    const validationErrors = validatePaymentData(body);
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          details: validationErrors 
        },
        { status: 400 }
      );
    }

    // Create payment request
    const paymentRequest: PaymentRequest = {
      amount: body.amount,
      currency: body.currency || 'BWP',
      paymentMethod: body.paymentMethod,
      customerInfo: {
        name: body.customerName,
        email: body.customerEmail,
        phone: body.customerPhone
      },
      serviceInfo: {
        serviceId: body.serviceId,
        clientId: body.clientId,
        description: body.serviceDescription || 'School of Dropouts Service'
      },
      metadata: {
        businessName: body.businessName,
        businessType: body.businessType,
        source: 'website'
      }
    };

    // Process payment
    const result = await processPayment(paymentRequest);

    if (!result.success) {
      return NextResponse.json(
        { 
          success: false, 
          error: result.message 
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      paymentId: result.paymentId,
      clientSecret: result.clientSecret,
      transactionId: result.transactionId,
      status: result.status,
      message: result.message,
      nextAction: result.nextAction
    });

  } catch (error) {
    console.error('Payment intent creation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}