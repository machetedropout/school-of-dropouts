// Service repository for database operations

import { executeQuery } from '../connection';
import { Service } from '@/types';

export interface ServiceRow {
  id: string;
  title: string;
  description: string;
  category: 'start' | 'scale' | 'resources';
  service_type: string;
  base_price: number;
  currency: string;
  billing_type: 'one-time' | 'monthly' | 'custom';
  features: string; // JSON string
  deliverables: string; // JSON string
  requirements: string; // JSON string
  timeline: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export class ServiceRepository {
  // Get all active services
  static async findAll(): Promise<Service[]> {
    const query = `
      SELECT * FROM services 
      WHERE is_active = TRUE 
      ORDER BY category, title
    `;
    
    const rows = await executeQuery<ServiceRow>(query);
    return rows.map(row => this.mapRowToService(row));
  }

  // Get services by category
  static async findByCategory(category: 'start' | 'scale' | 'resources'): Promise<Service[]> {
    const query = `
      SELECT * FROM services 
      WHERE category = ? AND is_active = TRUE 
      ORDER BY title
    `;
    
    const rows = await executeQuery<ServiceRow>(query, [category]);
    return rows.map(row => this.mapRowToService(row));
  }

  // Find service by ID
  static async findById(id: string): Promise<Service | null> {
    const query = `
      SELECT * FROM services WHERE id = ?
    `;
    
    const rows = await executeQuery<ServiceRow>(query, [id]);
    
    if (rows.length === 0) {
      return null;
    }

    return this.mapRowToService(rows[0]);
  }

  // Create a new service
  static async create(service: Service): Promise<string> {
    const query = `
      INSERT INTO services (
        id, title, description, category, service_type, base_price, currency, 
        billing_type, features, deliverables, requirements, timeline, is_active
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      service.id,
      service.title,
      service.description,
      service.category,
      service.serviceType,
      service.pricing.basePrice,
      service.pricing.currency,
      service.pricing.billingType,
      JSON.stringify(service.features),
      JSON.stringify(service.deliverables),
      JSON.stringify(service.requirements),
      service.timeline,
      service.isActive
    ];

    await executeQuery(query, params);
    return service.id;
  }

  // Update service
  static async update(id: string, updates: Partial<Service>): Promise<boolean> {
    const fields: string[] = [];
    const params: any[] = [];

    if (updates.title !== undefined) {
      fields.push('title = ?');
      params.push(updates.title);
    }

    if (updates.description !== undefined) {
      fields.push('description = ?');
      params.push(updates.description);
    }

    if (updates.pricing !== undefined) {
      if (updates.pricing.basePrice !== undefined) {
        fields.push('base_price = ?');
        params.push(updates.pricing.basePrice);
      }
      if (updates.pricing.currency !== undefined) {
        fields.push('currency = ?');
        params.push(updates.pricing.currency);
      }
      if (updates.pricing.billingType !== undefined) {
        fields.push('billing_type = ?');
        params.push(updates.pricing.billingType);
      }
    }

    if (updates.features !== undefined) {
      fields.push('features = ?');
      params.push(JSON.stringify(updates.features));
    }

    if (updates.deliverables !== undefined) {
      fields.push('deliverables = ?');
      params.push(JSON.stringify(updates.deliverables));
    }

    if (updates.requirements !== undefined) {
      fields.push('requirements = ?');
      params.push(JSON.stringify(updates.requirements));
    }

    if (updates.timeline !== undefined) {
      fields.push('timeline = ?');
      params.push(updates.timeline);
    }

    if (updates.isActive !== undefined) {
      fields.push('is_active = ?');
      params.push(updates.isActive);
    }

    if (fields.length === 0) {
      return false;
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `
      UPDATE services 
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    const result = await executeQuery(query, params);
    return Array.isArray(result) && result.length > 0;
  }

  // Delete service (soft delete by setting is_active to false)
  static async delete(id: string): Promise<boolean> {
    const query = `
      UPDATE services 
      SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const result = await executeQuery(query, [id]);
    return Array.isArray(result) && result.length > 0;
  }

  // Get service statistics
  static async getStatistics(): Promise<{
    totalServices: number;
    activeServices: number;
    servicesByCategory: Record<string, number>;
    popularServices: Array<{ id: string; title: string; purchaseCount: number }>;
  }> {
    // Total services
    const totalQuery = 'SELECT COUNT(*) as total FROM services';
    const totalResult = await executeQuery<{ total: number }>(totalQuery);
    const totalServices = totalResult[0]?.total || 0;

    // Active services
    const activeQuery = 'SELECT COUNT(*) as total FROM services WHERE is_active = TRUE';
    const activeResult = await executeQuery<{ total: number }>(activeQuery);
    const activeServices = activeResult[0]?.total || 0;

    // Services by category
    const categoryQuery = `
      SELECT category, COUNT(*) as count 
      FROM services 
      WHERE is_active = TRUE 
      GROUP BY category
    `;
    const categoryResult = await executeQuery<{ category: string; count: number }>(categoryQuery);
    const servicesByCategory = categoryResult.reduce((acc, row) => {
      acc[row.category] = row.count;
      return acc;
    }, {} as Record<string, number>);

    // Popular services (by purchase count)
    const popularQuery = `
      SELECT s.id, s.title, COUNT(sp.id) as purchase_count
      FROM services s
      LEFT JOIN service_purchases sp ON s.id = sp.service_id
      WHERE s.is_active = TRUE
      GROUP BY s.id, s.title
      ORDER BY purchase_count DESC
      LIMIT 5
    `;
    const popularResult = await executeQuery<{ id: string; title: string; purchase_count: number }>(popularQuery);
    const popularServices = popularResult.map(row => ({
      id: row.id,
      title: row.title,
      purchaseCount: row.purchase_count
    }));

    return {
      totalServices,
      activeServices,
      servicesByCategory,
      popularServices
    };
  }

  // Search services
  static async search(searchTerm: string): Promise<Service[]> {
    const searchPattern = `%${searchTerm}%`;
    
    const query = `
      SELECT * FROM services 
      WHERE is_active = TRUE 
      AND (title LIKE ? OR description LIKE ? OR JSON_SEARCH(features, 'one', ?) IS NOT NULL)
      ORDER BY title
    `;
    
    const rows = await executeQuery<ServiceRow>(query, [searchPattern, searchPattern, searchPattern]);
    return rows.map(row => this.mapRowToService(row));
  }

  // Map database row to Service object
  private static mapRowToService(row: ServiceRow): Service {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      serviceType: row.service_type as "legal" | "tax" | "licensing" | "marketing" | "funding" | "education",
      pricing: {
        basePrice: row.base_price,
        currency: row.currency as 'USD' | 'BWP',
        billingType: row.billing_type
      },
      features: row.features ? JSON.parse(row.features) : [],
      deliverables: row.deliverables ? JSON.parse(row.deliverables) : [],
      requirements: row.requirements ? JSON.parse(row.requirements) : [],
      timeline: row.timeline,
      isActive: row.is_active
    };
  }
}