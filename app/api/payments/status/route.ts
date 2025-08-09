// API route for checking payment status

import { NextRequest, NextResponse } from 'next/server';
import { retrievePaymentIntent } from '@/lib/payments/dpo';
import { checkPaymentStatus } from '@/lib/payments/mobile-money';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const paymentId = searchParams.get('paymentId');
    const paymentMethod = searchParams.get('paymentMethod');

    if (!paymentId) {
      return NextResponse.json(
        { error: 'Payment ID is required' },
        { status: 400 }
      );
    }

    let status, message;

    if (paymentMethod === 'visa') {
      // Check DPO payment status
      const result = await retrievePaymentIntent(paymentId);
      status = result.status;
      message = result.message;
    } else {
      // Check mobile money payment status
      const result = await checkPaymentStatus(paymentId, paymentMethod || '');
      status = result.status;
      message = result.message;
    }

    return NextResponse.json({
      success: true,
      paymentId,
      status,
      message
    });

  } catch (error) {
    console.error('Payment status check error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check payment status' 
      },
      { status: 500 }
    );
  }
}

// DPO status mapping is handled in the retrievePaymentIntent function

function getStatusMessage(status: string): string {
  switch (status) {
    case 'pending':
      return 'Payment is being processed';
    case 'processing':
      return 'Payment is currently processing';
    case 'completed':
      return 'Payment completed successfully';
    case 'failed':
      return 'Payment failed or was canceled';
    default:
      return 'Unknown payment status';
  }
}