// Service model with validation and business logic

import { Service } from '@/types';
import { formatCurrency } from '@/utils/formatting';

export class ServiceModel {
  private data: Service;

  constructor(serviceData: Service) {
    this.validateService(serviceData);
    this.data = serviceData;
  }

  private validateService(service: Service): void {
    if (!service.id || service.id.trim().length === 0) {
      throw new Error('Service ID is required');
    }

    if (!service.title || service.title.trim().length < 3) {
      throw new Error('Service title must be at least 3 characters');
    }

    if (!service.description || service.description.trim().length < 10) {
      throw new Error('Service description must be at least 10 characters');
    }

    if (!['start', 'scale', 'resources'].includes(service.category)) {
      throw new Error('Service category must be start, scale, or resources');
    }

    if (service.pricing.basePrice <= 0) {
      throw new Error('Service price must be greater than 0');
    }

    if (!['BWP', 'USD'].includes(service.pricing.currency)) {
      throw new Error('Currency must be BWP or USD');
    }

    if (service.features.length === 0) {
      throw new Error('Service must have at least one feature');
    }

    if (service.deliverables.length === 0) {
      throw new Error('Service must have at least one deliverable');
    }
  }

  // Getters
  get id(): string { return this.data.id; }
  get title(): string { return this.data.title; }
  get description(): string { return this.data.description; }
  get category(): string { return this.data.category; }
  get serviceType(): string { return this.data.serviceType; }
  get pricing(): Service['pricing'] { return this.data.pricing; }
  get features(): string[] { return this.data.features; }
  get deliverables(): string[] { return this.data.deliverables; }
  get timeline(): string { return this.data.timeline; }
  get requirements(): string[] { return this.data.requirements; }
  get isActive(): boolean { return this.data.isActive; }

  // Business logic methods
  getFormattedPrice(): string {
    return formatCurrency(this.data.pricing.basePrice, this.data.pricing.currency);
  }

  getPriceWithBilling(): string {
    const price = this.getFormattedPrice();
    const billing = this.data.pricing.billingType;
    
    switch (billing) {
      case 'one-time':
        return `${price} (one-time)`;
      case 'monthly':
        return `${price}/month`;
      case 'custom':
        return `${price} (custom billing)`;
      default:
        return price;
    }
  }

  isAvailable(): boolean {
    return this.data.isActive;
  }

  hasRequirements(): boolean {
    return this.data.requirements.length > 0;
  }

  getEstimatedDuration(): string {
    return this.data.timeline;
  }

  // Convert to plain object for API responses
  toJSON(): Service {
    return { ...this.data };
  }

  // Static factory methods
  static fromJSON(data: any): ServiceModel {
    return new ServiceModel(data as Service);
  }

  static createStartService(data: Partial<Service>): ServiceModel {
    const serviceData: Service = {
      category: 'start',
      serviceType: 'legal',
      pricing: {
        basePrice: 1000,
        currency: 'BWP',
        billingType: 'one-time'
      },
      features: [],
      deliverables: [],
      timeline: '5-7 business days',
      requirements: [],
      isActive: true,
      ...data,
      id: data.id || '',
      title: data.title || '',
      description: data.description || ''
    };

    return new ServiceModel(serviceData);
  }

  static createScaleService(data: Partial<Service>): ServiceModel {
    const serviceData: Service = {
      category: 'scale',
      serviceType: 'marketing',
      pricing: {
        basePrice: 5000,
        currency: 'BWP',
        billingType: 'one-time'
      },
      features: [],
      deliverables: [],
      timeline: '7-14 business days',
      requirements: [],
      isActive: true,
      ...data,
      id: data.id || '',
      title: data.title || '',
      description: data.description || ''
    };

    return new ServiceModel(serviceData);
  }
}