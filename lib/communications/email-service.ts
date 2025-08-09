// Email service integration for notifications and communications

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  variables: string[];
}

export interface EmailData {
  to: string;
  cc?: string[];
  bcc?: string[];
  subject: string;
  htmlContent?: string;
  textContent?: string;
  templateId?: string;
  templateData?: Record<string, any>;
  attachments?: {
    filename: string;
    content: string;
    contentType: string;
  }[];
}

export interface EmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

// Email templates for different communication types
export const EMAIL_TEMPLATES: Record<string, EmailTemplate> = {
  CONTACT_FORM_SUBMISSION: {
    id: 'contact_form',
    name: 'Contact Form Submission',
    subject: 'Thank you for contacting School of Dropouts',
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #DC2626; color: white; padding: 20px; text-align: center;">
          <h1>School of Dropouts</h1>
          <p>Start Yesterday. Stay Different.</p>
        </div>
        <div style="padding: 20px;">
          <h2>Thank you for reaching out, {{customerName}}!</h2>
          <p>We've received your message and will get back to you within 24 hours.</p>
          
          <div style="background-color: #f5f5f5; padding: 15px; margin: 20px 0; border-radius: 5px;">
            <h3>Your Message:</h3>
            <p>{{message}}</p>
          </div>
          
          <p><strong>What happens next:</strong></p>
          <ul>
            <li>Our team will review your inquiry</li>
            <li>We'll contact you via {{contactMethod}} within 24 hours</li>
            <li>We'll provide a detailed response to your questions</li>
          </ul>
          
          <p>Need immediate assistance? Contact us:</p>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/26771234567">+267 71 234 567</a></li>
            <li>Email: hello@schoolofdropouts.com</li>
            <li>Phone: +267 71 234 567</li>
          </ul>
          
          <p>Best regards,<br>The School of Dropouts Team</p>
        </div>
      </div>
    `,
    textContent: `
      Thank you for contacting School of Dropouts, {{customerName}}!
      
      We've received your message: "{{message}}"
      
      We'll get back to you via {{contactMethod}} within 24 hours.
      
      Need immediate assistance?
      WhatsApp: +267 71 234 567
      Email: hello@schoolofdropouts.com
      
      Best regards,
      The School of Dropouts Team
    `,
    variables: ['customerName', 'message', 'contactMethod']
  },
  
  PAYMENT_CONFIRMATION: {
    id: 'payment_confirmation',
    name: 'Payment Confirmation',
    subject: 'Payment Confirmed - School of Dropouts',
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #DC2626; color: white; padding: 20px; text-align: center;">
          <h1>Payment Confirmed!</h1>
        </div>
        <div style="padding: 20px;">
          <h2>Thank you, {{customerName}}!</h2>
          <p>Your payment has been successfully processed.</p>
          
          <div style="background-color: #f0f9ff; padding: 15px; margin: 20px 0; border-radius: 5px; border-left: 4px solid #3b82f6;">
            <h3>Payment Details:</h3>
            <ul style="list-style: none; padding: 0;">
              <li><strong>Service:</strong> {{serviceName}}</li>
              <li><strong>Amount:</strong> {{amount}} {{currency}}</li>
              <li><strong>Payment ID:</strong> {{paymentId}}</li>
              <li><strong>Date:</strong> {{paymentDate}}</li>
            </ul>
          </div>
          
          <div style="background-color: #f0fdf4; padding: 15px; margin: 20px 0; border-radius: 5px; border-left: 4px solid #22c55e;">
            <h3>What happens next:</h3>
            <ul>
              <li>✅ Our team will contact you within 24 hours</li>
              <li>✅ We'll begin working on your service immediately</li>
              <li>✅ You'll receive regular updates on progress</li>
              <li>✅ Service completion: {{timeline}}</li>
            </ul>
          </div>
          
          <p>Questions? Contact us anytime:</p>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/26771234567">+267 71 234 567</a></li>
            <li>Email: hello@schoolofdropouts.com</li>
          </ul>
          
          <p>Best regards,<br>The School of Dropouts Team</p>
        </div>
      </div>
    `,
    textContent: `
      Payment Confirmed!
      
      Thank you, {{customerName}}!
      Your payment has been successfully processed.
      
      Payment Details:
      - Service: {{serviceName}}
      - Amount: {{amount}} {{currency}}
      - Payment ID: {{paymentId}}
      - Date: {{paymentDate}}
      
      What happens next:
      - Our team will contact you within 24 hours
      - We'll begin working on your service immediately
      - Service completion: {{timeline}}
      
      Questions? Contact us:
      WhatsApp: +267 71 234 567
      Email: hello@schoolofdropouts.com
      
      Best regards,
      The School of Dropouts Team
    `,
    variables: ['customerName', 'serviceName', 'amount', 'currency', 'paymentId', 'paymentDate', 'timeline']
  },

  SERVICE_ONBOARDING: {
    id: 'service_onboarding',
    name: 'Service Onboarding',
    subject: 'Welcome to School of Dropouts - Let\'s get started!',
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #DC2626; color: white; padding: 20px; text-align: center;">
          <h1>Welcome to School of Dropouts!</h1>
          <p>Let's get your {{serviceName}} started</p>
        </div>
        <div style="padding: 20px;">
          <h2>Hi {{customerName}},</h2>
          <p>We're excited to help you with your {{serviceName}}. Here's what we need to get started:</p>
          
          <div style="background-color: #fef3c7; padding: 15px; margin: 20px 0; border-radius: 5px; border-left: 4px solid #f59e0b;">
            <h3>Required Documents/Information:</h3>
            <ul>
              {{#each requirements}}
              <li>{{this}}</li>
              {{/each}}
            </ul>
          </div>
          
          <div style="background-color: #f0f9ff; padding: 15px; margin: 20px 0; border-radius: 5px;">
            <h3>Next Steps:</h3>
            <ol>
              <li>Gather the required documents listed above</li>
              <li>Reply to this email with the documents attached</li>
              <li>Our team will review and begin processing</li>
              <li>We'll keep you updated throughout the process</li>
            </ol>
          </div>
          
          <p><strong>Timeline:</strong> {{timeline}}</p>
          <p><strong>Your dedicated contact:</strong> {{contactPerson}}</p>
          
          <p>Questions or need help? We're here for you:</p>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/26771234567">+267 71 234 567</a></li>
            <li>Email: hello@schoolofdropouts.com</li>
          </ul>
          
          <p>Let's build something amazing together!</p>
          <p>The School of Dropouts Team</p>
        </div>
      </div>
    `,
    textContent: `
      Welcome to School of Dropouts!
      
      Hi {{customerName}},
      
      We're excited to help you with your {{serviceName}}.
      
      Required Documents/Information:
      {{#each requirements}}
      - {{this}}
      {{/each}}
      
      Next Steps:
      1. Gather the required documents
      2. Reply to this email with documents attached
      3. Our team will review and begin processing
      4. We'll keep you updated throughout
      
      Timeline: {{timeline}}
      Contact: {{contactPerson}}
      
      Questions? WhatsApp: +267 71 234 567
      
      Let's build something amazing together!
      The School of Dropouts Team
    `,
    variables: ['customerName', 'serviceName', 'requirements', 'timeline', 'contactPerson']
  }
};

// Mock email service (in production, integrate with Resend, SendGrid, etc.)
export const sendEmail = async (emailData: EmailData): Promise<EmailResult> => {
  try {
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, this would integrate with actual email service
    console.log('Sending email:', {
      to: emailData.to,
      subject: emailData.subject,
      template: emailData.templateId
    });

    // Simulate successful email sending
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      success: true,
      messageId
    };

  } catch (error) {
    console.error('Email sending error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email'
    };
  }
};

export const sendTemplateEmail = async (
  templateId: string,
  to: string,
  templateData: Record<string, any>,
  options?: {
    cc?: string[];
    bcc?: string[];
  }
): Promise<EmailResult> => {
  const template = EMAIL_TEMPLATES[templateId];
  if (!template) {
    return {
      success: false,
      error: `Template ${templateId} not found`
    };
  }

  // Replace template variables
  let htmlContent = template.htmlContent;
  let textContent = template.textContent;
  let subject = template.subject;

  Object.entries(templateData).forEach(([key, value]) => {
    const placeholder = `{{${key}}}`;
    htmlContent = htmlContent.replace(new RegExp(placeholder, 'g'), String(value));
    textContent = textContent.replace(new RegExp(placeholder, 'g'), String(value));
    subject = subject.replace(new RegExp(placeholder, 'g'), String(value));
  });

  return sendEmail({
    to,
    cc: options?.cc,
    bcc: options?.bcc,
    subject,
    htmlContent,
    textContent,
    templateId
  });
};

// Specific email functions
export const sendContactFormConfirmation = async (
  customerEmail: string,
  customerName: string,
  message: string,
  contactMethod: string
): Promise<EmailResult> => {
  return sendTemplateEmail('CONTACT_FORM_SUBMISSION', customerEmail, {
    customerName,
    message,
    contactMethod
  });
};

export const sendPaymentConfirmation = async (
  customerEmail: string,
  customerName: string,
  serviceName: string,
  amount: number,
  currency: string,
  paymentId: string,
  timeline: string
): Promise<EmailResult> => {
  return sendTemplateEmail('PAYMENT_CONFIRMATION', customerEmail, {
    customerName,
    serviceName,
    amount: amount.toLocaleString(),
    currency,
    paymentId,
    paymentDate: new Date().toLocaleDateString(),
    timeline
  });
};

export const sendServiceOnboarding = async (
  customerEmail: string,
  customerName: string,
  serviceName: string,
  requirements: string[],
  timeline: string,
  contactPerson: string = 'School of Dropouts Team'
): Promise<EmailResult> => {
  return sendTemplateEmail('SERVICE_ONBOARDING', customerEmail, {
    customerName,
    serviceName,
    requirements,
    timeline,
    contactPerson
  });
};