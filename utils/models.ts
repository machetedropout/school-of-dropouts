// Model utility functions

import { ServiceModel, ClientModel, ServicePurchaseModel } from '@/models';
import { Service, Client, ServicePurchase } from '@/types';

// Service utilities
export const createServiceFromData = (data: any): ServiceModel => {
  try {
    return ServiceModel.fromJSON(data);
  } catch (error) {
    throw new Error(`Invalid service data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const validateAndCreateService = (data: any): ServiceModel => {
  const requiredFields = ['id', 'title', 'description', 'category', 'pricing'];
  
  for (const field of requiredFields) {
    if (!data[field]) {
      throw new Error(`Missing required field: ${field}`);
    }
  }

  return createServiceFromData(data);
};

// Client utilities
export const createClientFromData = (data: any): ClientModel => {
  try {
    return ClientModel.fromJSON(data);
  } catch (error) {
    throw new Error(`Invalid client data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const createNewClient = (email: string, contactPreference: 'email' | 'phone' | 'whatsapp' = 'email'): ClientModel => {
  return ClientModel.create(email, contactPreference);
};

// ServicePurchase utilities
export const createPurchaseFromData = (data: any): ServicePurchaseModel => {
  try {
    return ServicePurchaseModel.fromJSON(data);
  } catch (error) {
    throw new Error(`Invalid purchase data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const createNewPurchase = (
  clientId: string,
  serviceId: string,
  amount: number,
  currency: 'BWP' | 'USD',
  paymentMethod: 'visa' | 'orange_money' | 'myzaka' | 'smega'
): ServicePurchaseModel => {
  return ServicePurchaseModel.create(clientId, serviceId, amount, currency, paymentMethod);
};

// Bulk operations
export const createServicesFromArray = (servicesData: any[]): ServiceModel[] => {
  return servicesData.map(data => createServiceFromData(data));
};

export const createClientsFromArray = (clientsData: any[]): ClientModel[] => {
  return clientsData.map(data => createClientFromData(data));
};

export const createPurchasesFromArray = (purchasesData: any[]): ServicePurchaseModel[] => {
  return purchasesData.map(data => createPurchaseFromData(data));
};

// Search and filter utilities
export const filterServicesByCategory = (services: ServiceModel[], category: 'start' | 'scale' | 'resources'): ServiceModel[] => {
  return services.filter(service => service.category === category);
};

export const filterActiveServices = (services: ServiceModel[]): ServiceModel[] => {
  return services.filter(service => service.isActive);
};

export const filterClientsByStatus = (clients: ClientModel[], hasCompletedServices: boolean): ClientModel[] => {
  return clients.filter(client => client.hasCompletedServices() === hasCompletedServices);
};

export const filterPurchasesByStatus = (purchases: ServicePurchaseModel[], status: string): ServicePurchaseModel[] => {
  return purchases.filter(purchase => purchase.status === status);
};

// Statistics utilities
export const calculateTotalRevenue = (purchases: ServicePurchaseModel[]): number => {
  return purchases
    .filter(purchase => purchase.isPaid())
    .reduce((total, purchase) => total + purchase.amount, 0);
};

export const getServicePopularity = (purchases: ServicePurchaseModel[]): Record<string, number> => {
  const popularity: Record<string, number> = {};
  
  purchases.forEach(purchase => {
    const serviceId = purchase.serviceId;
    popularity[serviceId] = (popularity[serviceId] || 0) + 1;
  });

  return popularity;
};

export const getPaymentMethodStats = (purchases: ServicePurchaseModel[]): Record<string, number> => {
  const stats: Record<string, number> = {};
  
  purchases.forEach(purchase => {
    const method = purchase.paymentMethod;
    stats[method] = (stats[method] || 0) + 1;
  });

  return stats;
};