// Service purchase repository for database operations

import { executeQuery } from '../connection';
import { ServicePurchase } from '@/types';

export interface ServicePurchaseRow {
  id: string;
  client_id: string;
  service_id: string;
  payment_id: string;
  payment_method: 'visa' | 'orange_money' | 'myzaka' | 'smega';
  amount: number;
  currency: string;
  status: 'pending' | 'paid' | 'in-progress' | 'completed';
  purchase_date: Date;
  completion_date?: Date;
  deliverables: string; // JSON string
  metadata: string; // JSON string
}

export class ServicePurchaseRepository {
  // Create a new service purchase
  static async create(purchase: ServicePurchase): Promise<string> {
    const query = `
      INSERT INTO service_purchases (
        id, client_id, service_id, payment_id, payment_method, 
        amount, currency, status, purchase_date, deliverables, metadata
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      purchase.id,
      purchase.clientId,
      purchase.serviceId,
      purchase.paymentId,
      purchase.paymentMethod,
      purchase.amount,
      purchase.currency,
      purchase.status,
      purchase.purchaseDate,
      JSON.stringify(purchase.deliverables),
      JSON.stringify({}) // metadata
    ];

    await executeQuery(query, params);
    return purchase.id;
  }

  // Find purchase by ID
  static async findById(id: string): Promise<ServicePurchase | null> {
    const query = `
      SELECT * FROM service_purchases WHERE id = ?
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [id]);
    
    if (rows.length === 0) {
      return null;
    }

    return this.mapRowToPurchase(rows[0]);
  }

  // Find purchases by client ID
  static async findByClientId(clientId: string): Promise<ServicePurchase[]> {
    const query = `
      SELECT * FROM service_purchases 
      WHERE client_id = ? 
      ORDER BY purchase_date DESC
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [clientId]);
    return rows.map(row => this.mapRowToPurchase(row));
  }

  // Find purchases by service ID
  static async findByServiceId(serviceId: string): Promise<ServicePurchase[]> {
    const query = `
      SELECT * FROM service_purchases 
      WHERE service_id = ? 
      ORDER BY purchase_date DESC
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [serviceId]);
    return rows.map(row => this.mapRowToPurchase(row));
  }

  // Update purchase status
  static async updateStatus(id: string, status: 'pending' | 'paid' | 'in-progress' | 'completed'): Promise<boolean> {
    const fields = ['status = ?'];
    const params: any[] = [status];

    // Set completion date if status is completed
    if (status === 'completed') {
      fields.push('completion_date = CURRENT_TIMESTAMP');
    }

    params.push(id);
    
    const query = `
      UPDATE service_purchases 
      SET ${fields.join(', ')}
      WHERE id = ?
    `;
    const result = await executeQuery(query, params);
    return Array.isArray(result) && result.length > 0;
  }

  // Update deliverables
  static async updateDeliverables(id: string, deliverables: string[]): Promise<boolean> {
    const query = `
      UPDATE service_purchases 
      SET deliverables = ?
      WHERE id = ?
    `;

    const result = await executeQuery(query, [JSON.stringify(deliverables), id]);
    return Array.isArray(result) && result.length > 0;
  }

  // Get all purchases with pagination
  static async findAll(page: number = 1, limit: number = 50): Promise<{
    purchases: ServicePurchase[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const offset = (page - 1) * limit;

    // Get total count
    const countQuery = 'SELECT COUNT(*) as total FROM service_purchases';
    const countResult = await executeQuery<{ total: number }>(countQuery);
    const total = countResult[0]?.total || 0;

    // Get purchases
    const query = `
      SELECT * FROM service_purchases 
      ORDER BY purchase_date DESC 
      LIMIT ? OFFSET ?
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [limit, offset]);
    const purchases = rows.map(row => this.mapRowToPurchase(row));

    return {
      purchases,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    };
  }

  // Get purchases by status
  static async findByStatus(status: 'pending' | 'paid' | 'in-progress' | 'completed'): Promise<ServicePurchase[]> {
    const query = `
      SELECT * FROM service_purchases 
      WHERE status = ? 
      ORDER BY purchase_date DESC
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [status]);
    return rows.map(row => this.mapRowToPurchase(row));
  }

  // Get purchase statistics
  static async getStatistics(): Promise<{
    totalPurchases: number;
    totalRevenue: number;
    purchasesByStatus: Record<string, number>;
    purchasesByPaymentMethod: Record<string, number>;
    revenueByMonth: Array<{ month: string; revenue: number }>;
  }> {
    // Total purchases
    const totalQuery = 'SELECT COUNT(*) as total FROM service_purchases';
    const totalResult = await executeQuery<{ total: number }>(totalQuery);
    const totalPurchases = totalResult[0]?.total || 0;

    // Total revenue (only paid and completed)
    const revenueQuery = `
      SELECT SUM(amount) as total 
      FROM service_purchases 
      WHERE status IN ('paid', 'completed')
    `;
    const revenueResult = await executeQuery<{ total: number }>(revenueQuery);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Purchases by status
    const statusQuery = `
      SELECT status, COUNT(*) as count 
      FROM service_purchases 
      GROUP BY status
    `;
    const statusResult = await executeQuery<{ status: string; count: number }>(statusQuery);
    const purchasesByStatus = statusResult.reduce((acc, row) => {
      acc[row.status] = row.count;
      return acc;
    }, {} as Record<string, number>);

    // Purchases by payment method
    const paymentQuery = `
      SELECT payment_method, COUNT(*) as count 
      FROM service_purchases 
      GROUP BY payment_method
    `;
    const paymentResult = await executeQuery<{ payment_method: string; count: number }>(paymentQuery);
    const purchasesByPaymentMethod = paymentResult.reduce((acc, row) => {
      acc[row.payment_method] = row.count;
      return acc;
    }, {} as Record<string, number>);

    // Revenue by month (last 12 months)
    const monthlyQuery = `
      SELECT 
        DATE_FORMAT(purchase_date, '%Y-%m') as month,
        SUM(amount) as revenue
      FROM service_purchases 
      WHERE status IN ('paid', 'completed')
      AND purchase_date >= DATE_SUB(CURRENT_DATE, INTERVAL 12 MONTH)
      GROUP BY DATE_FORMAT(purchase_date, '%Y-%m')
      ORDER BY month
    `;
    const monthlyResult = await executeQuery<{ month: string; revenue: number }>(monthlyQuery);
    const revenueByMonth = monthlyResult.map(row => ({
      month: row.month,
      revenue: row.revenue
    }));

    return {
      totalPurchases,
      totalRevenue,
      purchasesByStatus,
      purchasesByPaymentMethod,
      revenueByMonth
    };
  }

  // Get recent purchases
  static async getRecent(limit: number = 10): Promise<ServicePurchase[]> {
    const query = `
      SELECT * FROM service_purchases 
      ORDER BY purchase_date DESC 
      LIMIT ?
    `;
    
    const rows = await executeQuery<ServicePurchaseRow>(query, [limit]);
    return rows.map(row => this.mapRowToPurchase(row));
  }

  // Map database row to ServicePurchase object
  private static mapRowToPurchase(row: ServicePurchaseRow): ServicePurchase {
    return {
      id: row.id,
      clientId: row.client_id,
      serviceId: row.service_id,
      paymentId: row.payment_id,
      paymentMethod: row.payment_method,
      amount: row.amount,
      currency: row.currency,
      status: row.status,
      purchaseDate: row.purchase_date,
      completionDate: row.completion_date,
      deliverables: row.deliverables ? JSON.parse(row.deliverables) : []
    };
  }
}