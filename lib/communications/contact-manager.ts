// Contact and communication management system

import { sendContactFormConfirmation, sendServiceOnboarding } from './email-service';
import { ClientModel } from '@/models';
import { COMPANY_INFO } from '@/utils/constants';

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  businessName?: string;
  businessType?: string;
  message: string;
  contactPreference: 'email' | 'phone' | 'whatsapp';
  complianceNeeds?: string[];
  source: 'contact_form' | 'service_inquiry' | 'consultation_request';
  serviceId?: string;
}

export interface ContactResult {
  success: boolean;
  contactId?: string;
  clientId?: string;
  message: string;
  nextSteps?: string[];
}

export interface CommunicationLog {
  id: string;
  clientId: string;
  type: 'email' | 'phone' | 'whatsapp' | 'meeting';
  direction: 'inbound' | 'outbound';
  subject?: string;
  content: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read' | 'replied';
  metadata?: Record<string, any>;
}

// Mock database for contact submissions (in production, use actual database)
const contactSubmissions: Map<string, ContactSubmission & { id: string; timestamp: Date }> = new Map();
const communicationLogs: Map<string, CommunicationLog> = new Map();

export const submitContactForm = async (submission: ContactSubmission): Promise<ContactResult> => {
  try {
    // Generate unique contact ID
    const contactId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store contact submission
    contactSubmissions.set(contactId, {
      ...submission,
      id: contactId,
      timestamp: new Date()
    });

    // Create or update client record
    let client: ClientModel | undefined;
    try {
      // In production, this would check if client exists in database
      client = ClientModel.create(submission.email, submission.contactPreference);
      
      if (submission.businessName) {
        client.updateBusinessInfo(submission.businessName, submission.businessType || '');
      }
      
      if (submission.complianceNeeds) {
        submission.complianceNeeds.forEach(need => client!.addComplianceNeed(need));
      }
    } catch (error) {
      console.error('Error creating client record:', error);
      // Continue with contact processing even if client creation fails
    }

    // Send confirmation email to customer
    try {
      await sendContactFormConfirmation(
        submission.email,
        submission.name,
        submission.message,
        getContactMethodDisplay(submission.contactPreference)
      );
    } catch (error) {
      console.error('Error sending confirmation email:', error);
      // Don't fail the entire process if email fails
    }

    // Log the communication
    const logId = await logCommunication({
      clientId: client?.id || 'unknown',
      type: 'email',
      direction: 'outbound',
      subject: 'Contact form confirmation',
      content: `Sent confirmation email for contact form submission: "${submission.message}"`,
      timestamp: new Date(),
      status: 'sent',
      metadata: {
        contactId,
        source: submission.source
      }
    });

    // Send internal notification (in production, notify team)
    await sendInternalNotification(submission, contactId);

    // Determine next steps based on submission type
    const nextSteps = getNextSteps(submission);

    return {
      success: true,
      contactId,
      clientId: client?.id,
      message: 'Thank you for contacting us! We\'ll get back to you within 24 hours.',
      nextSteps
    };

  } catch (error) {
    console.error('Contact form submission error:', error);
    return {
      success: false,
      message: 'Sorry, there was an error processing your request. Please try again or contact us directly.'
    };
  }
};

export const initiateServiceOnboarding = async (
  clientEmail: string,
  clientName: string,
  serviceId: string,
  serviceName: string,
  requirements: string[],
  timeline: string
): Promise<ContactResult> => {
  try {
    // Send onboarding email
    const emailResult = await sendServiceOnboarding(
      clientEmail,
      clientName,
      serviceName,
      requirements,
      timeline
    );

    if (!emailResult.success) {
      throw new Error(emailResult.error || 'Failed to send onboarding email');
    }

    // Log the communication
    await logCommunication({
      clientId: `client_${clientEmail}`, // In production, use actual client ID
      type: 'email',
      direction: 'outbound',
      subject: 'Service onboarding',
      content: `Sent onboarding email for ${serviceName}`,
      timestamp: new Date(),
      status: 'sent',
      metadata: {
        serviceId,
        emailMessageId: emailResult.messageId
      }
    });

    return {
      success: true,
      message: 'Onboarding email sent successfully',
      nextSteps: [
        'Client will receive onboarding email with requirements',
        'Client will provide required documents',
        'Service processing will begin',
        `Service completion: ${timeline}`
      ]
    };

  } catch (error) {
    console.error('Service onboarding error:', error);
    return {
      success: false,
      message: 'Failed to initiate service onboarding'
    };
  }
};

export const logCommunication = async (log: Omit<CommunicationLog, 'id'>): Promise<string> => {
  const logId = `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  communicationLogs.set(logId, {
    ...log,
    id: logId
  });

  return logId;
};

export const getCommunicationHistory = (clientId: string): CommunicationLog[] => {
  return Array.from(communicationLogs.values())
    .filter(log => log.clientId === clientId)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const getContactSubmission = (contactId: string) => {
  return contactSubmissions.get(contactId);
};

export const getAllContactSubmissions = () => {
  return Array.from(contactSubmissions.values())
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

// Helper functions
const getContactMethodDisplay = (method: string): string => {
  switch (method) {
    case 'email':
      return 'email';
    case 'phone':
      return 'phone call';
    case 'whatsapp':
      return 'WhatsApp';
    default:
      return method;
  }
};

const getNextSteps = (submission: ContactSubmission): string[] => {
  const baseSteps = [
    'We\'ll review your inquiry within 2 hours',
    `We\'ll contact you via ${getContactMethodDisplay(submission.contactPreference)} within 24 hours`
  ];

  if (submission.source === 'service_inquiry' && submission.serviceId) {
    baseSteps.push('We\'ll provide a detailed service proposal');
    baseSteps.push('Upon approval, we\'ll begin service delivery');
  } else if (submission.source === 'consultation_request') {
    baseSteps.push('We\'ll schedule a consultation call');
    baseSteps.push('We\'ll provide personalized recommendations');
  } else {
    baseSteps.push('We\'ll provide a detailed response to your questions');
  }

  return baseSteps;
};

const sendInternalNotification = async (submission: ContactSubmission, contactId: string): Promise<void> => {
  // In production, this would send notifications to the team
  // Could be email, Slack, SMS, etc.
  console.log('Internal notification:', {
    type: 'new_contact_submission',
    contactId,
    name: submission.name,
    email: submission.email,
    source: submission.source,
    serviceId: submission.serviceId,
    urgency: submission.source === 'service_inquiry' ? 'high' : 'normal'
  });

  // Mock team notification
  const teamNotification = {
    to: 'team@schoolofdropouts.com',
    subject: `New ${submission.source.replace('_', ' ')} from ${submission.name}`,
    content: `
      New contact submission received:
      
      Name: ${submission.name}
      Email: ${submission.email}
      Phone: ${submission.phone || 'Not provided'}
      Business: ${submission.businessName || 'Not provided'}
      Message: ${submission.message}
      
      Contact ID: ${contactId}
      Preferred contact: ${submission.contactPreference}
      Source: ${submission.source}
      ${submission.serviceId ? `Service: ${submission.serviceId}` : ''}
    `
  };

  // In production, send actual notification
  console.log('Team notification sent:', teamNotification);
};

// Contact method utilities
export const generateWhatsAppLink = (phone: string, message?: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  const formattedPhone = cleanPhone.startsWith('267') ? cleanPhone : `267${cleanPhone}`;
  const encodedMessage = message ? encodeURIComponent(message) : '';
  
  return `https://wa.me/${formattedPhone}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
};

export const generateEmailLink = (email: string, subject?: string, body?: string): string => {
  const params = new URLSearchParams();
  if (subject) params.append('subject', subject);
  if (body) params.append('body', body);
  
  return `mailto:${email}${params.toString() ? `?${params.toString()}` : ''}`;
};

export const generatePhoneLink = (phone: string): string => {
  return `tel:${phone}`;
};

// Contact information
export const getContactInfo = () => ({
  phone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
  whatsapp: COMPANY_INFO.whatsapp,
  address: COMPANY_INFO.address,
  businessHours: 'Monday - Friday: 8:00 AM - 6:00 PM (CAT)',
  responseTime: 'Within 24 hours',
  emergencyContact: COMPANY_INFO.whatsapp
});