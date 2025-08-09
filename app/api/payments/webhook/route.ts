// Webhook handler for payment confirmations

import { NextRequest, NextResponse } from 'next/server';
import { constructWebhookEvent } from '@/lib/payments/dpo';
import { checkPaymentStatus } from '@/lib/payments/mobile-money';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const dpoSignature = request.headers.get('x-dpo-signature');

    if (dpoSignature) {
      // Handle DPO webhook
      return await handleDPOWebhook(body);
    } else {
      // Handle mobile money webhook (if providers support webhooks)
      return await handleMobileMoneyWebhook(body);
    }
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 400 }
    );
  }
}

async function handleDPOWebhook(body: string) {
  try {
    const webhookData = constructWebhookEvent(JSON.parse(body));

    if (webhookData.status === 'completed') {
      await handlePaymentSuccess(webhookData);
    } else {
      await handlePaymentFailure(webhookData);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('DPO webhook error:', error);
    return NextResponse.json(
      { error: 'Invalid webhook data' },
      { status: 400 }
    );
  }
}

async function handleMobileMoneyWebhook(body: string) {
  try {
    const data = JSON.parse(body);
    
    // Handle mobile money payment status updates
    switch (data.status) {
      case 'completed':
        await handleMobilePaymentSuccess(data);
        break;
      case 'failed':
        await handleMobilePaymentFailure(data);
        break;
      default:
        console.log(`Unhandled mobile money status: ${data.status}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Mobile money webhook error:', error);
    return NextResponse.json(
      { error: 'Invalid webhook data' },
      { status: 400 }
    );
  }
}

async function handlePaymentSuccess(webhookData: any) {
  console.log('Payment succeeded:', webhookData.transactionId);
  
  // Update service purchase status
  // In production, this would update the database
  
  // Send confirmation email
  await sendPaymentConfirmation({
    customerEmail: webhookData.customerInfo.email,
    customerName: webhookData.customerInfo.name,
    serviceId: 'service', // Would be extracted from webhook data
    amount: webhookData.amount,
    currency: webhookData.currency,
    paymentId: webhookData.transactionId
  });
}

async function handlePaymentFailure(webhookData: any) {
  console.log('Payment failed:', webhookData.transactionId);
  
  // Update service purchase status to failed
  // Send failure notification if needed
}

async function handleMobilePaymentSuccess(data: any) {
  console.log('Mobile payment succeeded:', data.transactionId);
  
  // Update service purchase status
  // Send confirmation email
  await sendPaymentConfirmation({
    customerEmail: data.customerEmail,
    customerName: data.customerName,
    serviceId: data.serviceId,
    amount: data.amount,
    currency: 'BWP',
    paymentId: data.transactionId
  });
}

async function handleMobilePaymentFailure(data: any) {
  console.log('Mobile payment failed:', data.transactionId);
  
  // Update service purchase status to failed
}

async function sendPaymentConfirmation(params: {
  customerEmail: string;
  customerName: string;
  serviceId: string;
  amount: number;
  currency: string;
  paymentId: string;
}) {
  // In production, this would send an actual email
  console.log('Sending payment confirmation email:', params);
  
  // Example email content:
  const emailContent = {
    to: params.customerEmail,
    subject: 'Payment Confirmation - School of Dropouts',
    html: `
      <h2>Payment Confirmed!</h2>
      <p>Dear ${params.customerName},</p>
      <p>Your payment has been successfully processed.</p>
      <ul>
        <li>Service: ${params.serviceId}</li>
        <li>Amount: ${params.currency} ${params.amount}</li>
        <li>Payment ID: ${params.paymentId}</li>
      </ul>
      <p>We'll contact you within 24 hours to begin your service.</p>
      <p>Best regards,<br>School of Dropouts Team</p>
    `
  };
  
  // Send email using your preferred email service
  // await emailService.send(emailContent);
}