// Form interfaces for user inputs and validation

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  businessName?: string;
  message: string;
  contactPreference: "email" | "phone" | "whatsapp";
}

export interface BusinessInfoForm {
  businessName: string;
  businessType: string;
  complianceNeeds: string[];
  currentStatus: "idea" | "registered" | "operating";
  timeline: string;
  budget: string;
}

export interface ConsultationBooking {
  clientId: string;
  serviceType: string;
  preferredDate: Date;
  preferredTime: string;
  businessInfo: BusinessInfoForm;
  additionalNotes?: string;
}

export interface PaymentForm {
  serviceId: string;
  clientInfo: BusinessInfoForm;
  paymentMethod: "visa" | "orange_money" | "myzaka" | "smega";
  amount: number;
  currency: "BWP" | "USD";
}

export interface FormValidationError {
  field: string;
  message: string;
}