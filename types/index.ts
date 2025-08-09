// Core data models for School of Dropouts website

export interface Service {
  id: string;
  title: string;
  description: string;
  category: "start" | "scale" | "resources";
  serviceType:
    | "legal"
    | "tax"
    | "licensing"
    | "marketing"
    | "funding"
    | "education";
  pricing: {
    basePrice: number;
    currency: "USD" | "BWP";
    billingType: "one-time" | "monthly" | "custom";
  };
  features: string[];
  deliverables: string[];
  timeline: string;
  requirements: string[];
  isActive: boolean;
}

export interface Client {
  id: string;
  email: string;
  businessName?: string;
  businessType?: string;
  complianceNeeds: string[];
  contactPreference: "email" | "phone" | "whatsapp";
  phone?: string;
  createdAt: Date;
  services: ServicePurchase[];
}

export interface ServicePurchase {
  id: string;
  clientId: string;
  serviceId: string;
  paymentId: string;
  paymentMethod: "visa" | "orange_money" | "myzaka" | "smega";
  amount: number;
  currency: string;
  status: "pending" | "paid" | "in-progress" | "completed";
  purchaseDate: Date;
  completionDate?: Date;
  deliverables: string[];
}

export interface Resource {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: Date;
  readTime: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  relatedServices: string[];
}
