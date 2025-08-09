// Client model with validation and business logic

import { Client, ServicePurchase } from '@/types';
import { validateEmail, validatePhone, validateBusinessName } from '@/utils/validation';

export class ClientModel {
  private data: Client;

  constructor(clientData: Client) {
    this.validateClient(clientData);
    this.data = clientData;
  }

  private validateClient(client: Client): void {
    if (!client.id || client.id.trim().length === 0) {
      throw new Error('Client ID is required');
    }

    if (!client.email || !validateEmail(client.email)) {
      throw new Error('Valid email address is required');
    }

    if (client.businessName && !validateBusinessName(client.businessName)) {
      throw new Error('Business name must be between 2-100 characters');
    }

    if (client.phone && !validatePhone(client.phone)) {
      throw new Error('Valid Botswana phone number is required');
    }

    if (!['email', 'phone', 'whatsapp'].includes(client.contactPreference)) {
      throw new Error('Contact preference must be email, phone, or whatsapp');
    }

    if (client.contactPreference === 'phone' && !client.phone) {
      throw new Error('Phone number is required when phone is the preferred contact method');
    }

    if (client.contactPreference === 'whatsapp' && !client.phone) {
      throw new Error('Phone number is required when WhatsApp is the preferred contact method');
    }

    if (!Array.isArray(client.complianceNeeds)) {
      throw new Error('Compliance needs must be an array');
    }
  }

  // Getters
  get id(): string { return this.data.id; }
  get email(): string { return this.data.email; }
  get businessName(): string | undefined { return this.data.businessName; }
  get businessType(): string | undefined { return this.data.businessType; }
  get complianceNeeds(): string[] { return this.data.complianceNeeds; }
  get contactPreference(): string { return this.data.contactPreference; }
  get phone(): string | undefined { return this.data.phone; }
  get createdAt(): Date { return this.data.createdAt; }
  get services(): ServicePurchase[] { return this.data.services; }

  // Business logic methods
  getDisplayName(): string {
    return this.data.businessName || this.data.email.split('@')[0];
  }

  getFormattedPhone(): string {
    if (!this.data.phone) return '';
    
    const cleaned = this.data.phone.replace(/\D/g, '');
    if (cleaned.startsWith('267')) {
      return `+267 ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
    }
    if (cleaned.length === 8) {
      return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5)}`;
    }
    return this.data.phone;
  }

  getWhatsAppLink(): string {
    if (!this.data.phone) return '';
    const cleaned = this.data.phone.replace(/\D/g, '');
    const number = cleaned.startsWith('267') ? cleaned : `267${cleaned}`;
    return `https://wa.me/${number}`;
  }

  hasCompletedServices(): boolean {
    return this.data.services.some(service => service.status === 'completed');
  }

  getPendingServices(): ServicePurchase[] {
    return this.data.services.filter(service => 
      service.status === 'pending' || service.status === 'in-progress'
    );
  }

  getCompletedServices(): ServicePurchase[] {
    return this.data.services.filter(service => service.status === 'completed');
  }

  getTotalSpent(): number {
    return this.data.services
      .filter(service => service.status === 'paid' || service.status === 'completed')
      .reduce((total, service) => total + service.amount, 0);
  }

  isNewClient(): boolean {
    return this.data.services.length === 0;
  }

  needsBusinessInfo(): boolean {
    return !this.data.businessName || !this.data.businessType;
  }

  hasComplianceNeeds(): boolean {
    return this.data.complianceNeeds.length > 0;
  }

  // Update methods
  updateBusinessInfo(businessName: string, businessType: string): void {
    if (!validateBusinessName(businessName)) {
      throw new Error('Invalid business name');
    }
    
    this.data.businessName = businessName;
    this.data.businessType = businessType;
  }

  updateContactPreference(preference: 'email' | 'phone' | 'whatsapp', phone?: string): void {
    if ((preference === 'phone' || preference === 'whatsapp') && !phone) {
      throw new Error('Phone number required for phone/WhatsApp contact');
    }

    if (phone && !validatePhone(phone)) {
      throw new Error('Invalid phone number');
    }

    this.data.contactPreference = preference;
    if (phone) {
      this.data.phone = phone;
    }
  }

  addComplianceNeed(need: string): void {
    if (!this.data.complianceNeeds.includes(need)) {
      this.data.complianceNeeds.push(need);
    }
  }

  removeComplianceNeed(need: string): void {
    this.data.complianceNeeds = this.data.complianceNeeds.filter(n => n !== need);
  }

  addServicePurchase(purchase: ServicePurchase): void {
    this.data.services.push(purchase);
  }

  // Convert to plain object for API responses
  toJSON(): Client {
    return { ...this.data };
  }

  // Static factory methods
  static fromJSON(data: any): ClientModel {
    return new ClientModel({
      ...data,
      createdAt: new Date(data.createdAt)
    } as Client);
  }

  static create(email: string, contactPreference: 'email' | 'phone' | 'whatsapp' = 'email'): ClientModel {
    const clientData: Client = {
      id: `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email,
      contactPreference,
      complianceNeeds: [],
      createdAt: new Date(),
      services: []
    };

    return new ClientModel(clientData);
  }
}