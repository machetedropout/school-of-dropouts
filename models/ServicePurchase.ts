// ServicePurchase model with validation and business logic

import { ServicePurchase } from '@/types';
import { formatCurrency, formatDate } from '@/utils/formatting';

export class ServicePurchaseModel {
  private data: ServicePurchase;

  constructor(purchaseData: ServicePurchase) {
    this.validatePurchase(purchaseData);
    this.data = purchaseData;
  }

  private validatePurchase(purchase: ServicePurchase): void {
    if (!purchase.id || purchase.id.trim().length === 0) {
      throw new Error('Purchase ID is required');
    }

    if (!purchase.clientId || purchase.clientId.trim().length === 0) {
      throw new Error('Client ID is required');
    }

    if (!purchase.serviceId || purchase.serviceId.trim().length === 0) {
      throw new Error('Service ID is required');
    }

    if (!purchase.paymentId || purchase.paymentId.trim().length === 0) {
      throw new Error('Payment ID is required');
    }

    if (!['visa', 'orange_money', 'myzaka', 'smega'].includes(purchase.paymentMethod)) {
      throw new Error('Invalid payment method');
    }

    if (purchase.amount <= 0) {
      throw new Error('Purchase amount must be greater than 0');
    }

    if (!['BWP', 'USD'].includes(purchase.currency)) {
      throw new Error('Currency must be BWP or USD');
    }

    if (!['pending', 'paid', 'in-progress', 'completed'].includes(purchase.status)) {
      throw new Error('Invalid purchase status');
    }

    if (!Array.isArray(purchase.deliverables)) {
      throw new Error('Deliverables must be an array');
    }
  }

  // Getters
  get id(): string { return this.data.id; }
  get clientId(): string { return this.data.clientId; }
  get serviceId(): string { return this.data.serviceId; }
  get paymentId(): string { return this.data.paymentId; }
  get paymentMethod(): string { return this.data.paymentMethod; }
  get amount(): number { return this.data.amount; }
  get currency(): string { return this.data.currency; }
  get status(): string { return this.data.status; }
  get purchaseDate(): Date { return this.data.purchaseDate; }
  get completionDate(): Date | undefined { return this.data.completionDate; }
  get deliverables(): string[] { return this.data.deliverables; }

  // Business logic methods
  getFormattedAmount(): string {
    return formatCurrency(this.data.amount, this.data.currency as 'BWP' | 'USD');
  }

  getFormattedPurchaseDate(): string {
    return formatDate(this.data.purchaseDate);
  }

  getFormattedCompletionDate(): string {
    return this.data.completionDate ? formatDate(this.data.completionDate) : 'Not completed';
  }

  getPaymentMethodDisplay(): string {
    const methods = {
      visa: 'VISA Card',
      orange_money: 'Orange Money',
      myzaka: 'MyZaka',
      smega: 'Smega'
    };
    return methods[this.data.paymentMethod as keyof typeof methods] || this.data.paymentMethod;
  }

  getStatusDisplay(): string {
    const statuses = {
      pending: 'Payment Pending',
      paid: 'Payment Confirmed',
      'in-progress': 'Service In Progress',
      completed: 'Service Completed'
    };
    return statuses[this.data.status as keyof typeof statuses] || this.data.status;
  }

  getStatusColor(): string {
    const colors = {
      pending: 'text-yellow-600 bg-yellow-100',
      paid: 'text-blue-600 bg-blue-100',
      'in-progress': 'text-orange-600 bg-orange-100',
      completed: 'text-green-600 bg-green-100'
    };
    return colors[this.data.status as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  }

  isPending(): boolean {
    return this.data.status === 'pending';
  }

  isPaid(): boolean {
    return ['paid', 'in-progress', 'completed'].includes(this.data.status);
  }

  isInProgress(): boolean {
    return this.data.status === 'in-progress';
  }

  isCompleted(): boolean {
    return this.data.status === 'completed';
  }

  isMobileMoneyPayment(): boolean {
    return ['orange_money', 'myzaka', 'smega'].includes(this.data.paymentMethod);
  }

  getDurationInDays(): number {
    const endDate = this.data.completionDate || new Date();
    const startDate = this.data.purchaseDate;
    return Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  }

  hasDeliverables(): boolean {
    return this.data.deliverables.length > 0;
  }

  // Update methods
  updateStatus(status: 'pending' | 'paid' | 'in-progress' | 'completed'): void {
    const validTransitions: Record<string, string[]> = {
      pending: ['paid'],
      paid: ['in-progress'],
      'in-progress': ['completed'],
      completed: []
    };

    const currentStatus = this.data.status;
    const allowedTransitions = validTransitions[currentStatus] || [];
    
    if (!allowedTransitions.includes(status)) {
      throw new Error(`Cannot transition from ${this.data.status} to ${status}`);
    }

    this.data.status = status;

    if (status === 'completed' && !this.data.completionDate) {
      this.data.completionDate = new Date();
    }
  }

  addDeliverable(deliverable: string): void {
    if (!this.data.deliverables.includes(deliverable)) {
      this.data.deliverables.push(deliverable);
    }
  }

  removeDeliverable(deliverable: string): void {
    this.data.deliverables = this.data.deliverables.filter(d => d !== deliverable);
  }

  markAsCompleted(): void {
    this.updateStatus('completed');
  }

  // Convert to plain object for API responses
  toJSON(): ServicePurchase {
    return { ...this.data };
  }

  // Static factory methods
  static fromJSON(data: any): ServicePurchaseModel {
    return new ServicePurchaseModel({
      ...data,
      purchaseDate: new Date(data.purchaseDate),
      completionDate: data.completionDate ? new Date(data.completionDate) : undefined
    } as ServicePurchase);
  }

  static create(
    clientId: string,
    serviceId: string,
    amount: number,
    currency: 'BWP' | 'USD',
    paymentMethod: 'visa' | 'orange_money' | 'myzaka' | 'smega'
  ): ServicePurchaseModel {
    const purchaseData: ServicePurchase = {
      id: `purchase_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      clientId,
      serviceId,
      paymentId: `payment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      paymentMethod,
      amount,
      currency,
      status: 'pending',
      purchaseDate: new Date(),
      deliverables: []
    };

    return new ServicePurchaseModel(purchaseData);
  }
}