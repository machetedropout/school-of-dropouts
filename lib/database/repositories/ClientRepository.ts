// Client repository for database operations

import { executeQuery, executeTransaction } from '../connection';
import { Client, ServicePurchase } from '@/types';

export interface ClientRow {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  business_name?: string;
  business_type?: string;
  contact_preference: 'email' | 'phone' | 'whatsapp';
  compliance_needs: string; // JSON string
  created_at: Date;
  updated_at: Date;
}

export class ClientRepository {
  // Create a new client
  static async create(client: Omit<Client, 'services'>): Promise<string> {
    const query = `
      INSERT INTO clients (id, email, name, phone, business_name, business_type, contact_preference, compliance_needs)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      client.id,
      client.email,
      client.businessName || null,
      client.phone || null,
      client.businessName || null,
      client.businessType || null,
      client.contactPreference,
      JSON.stringify(client.complianceNeeds)
    ];

    await executeQuery(query, params);
    return client.id;
  }

  // Find client by ID
  static async findById(id: string): Promise<Client | null> {
    const query = `
      SELECT * FROM clients WHERE id = ?
    `;
    
    const rows = await executeQuery<ClientRow>(query, [id]);
    
    if (rows.length === 0) {
      return null;
    }

    return this.mapRowToClient(rows[0]);
  }

  // Find client by email
  static async findByEmail(email: string): Promise<Client | null> {
    const query = `
      SELECT * FROM clients WHERE email = ?
    `;
    
    const rows = await executeQuery<ClientRow>(query, [email]);
    
    if (rows.length === 0) {
      return null;
    }

    return this.mapRowToClient(rows[0]);
  }

  // Update client
  static async update(id: string, updates: Partial<Client>): Promise<boolean> {
    const fields: string[] = [];
    const params: any[] = [];

    if (updates.businessName !== undefined) {
      fields.push('name = ?', 'business_name = ?');
      params.push(updates.businessName, updates.businessName);
    }

    if (updates.phone !== undefined) {
      fields.push('phone = ?');
      params.push(updates.phone);
    }

    if (updates.businessType !== undefined) {
      fields.push('business_type = ?');
      params.push(updates.businessType);
    }

    if (updates.contactPreference !== undefined) {
      fields.push('contact_preference = ?');
      params.push(updates.contactPreference);
    }

    if (updates.complianceNeeds !== undefined) {
      fields.push('compliance_needs = ?');
      params.push(JSON.stringify(updates.complianceNeeds));
    }

    if (fields.length === 0) {
      return false;
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `
      UPDATE clients 
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    const result = await executeQuery(query, params);
    return Array.isArray(result) && result.length > 0;
  }

  // Delete client
  static async delete(id: string): Promise<boolean> {
    const query = `
      DELETE FROM clients WHERE id = ?
    `;

    const result = await executeQuery(query, [id]);
    return Array.isArray(result) && result.length > 0;
  }

  // Get all clients with pagination
  static async findAll(page: number = 1, limit: number = 50): Promise<{
    clients: Client[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const offset = (page - 1) * limit;

    // Get total count
    const countQuery = 'SELECT COUNT(*) as total FROM clients';
    const countResult = await executeQuery<{ total: number }>(countQuery);
    const total = countResult[0]?.total || 0;

    // Get clients
    const query = `
      SELECT * FROM clients 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `;
    
    const rows = await executeQuery<ClientRow>(query, [limit, offset]);
    const clients = rows.map(row => this.mapRowToClient(row));

    return {
      clients,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    };
  }

  // Search clients
  static async search(searchTerm: string, page: number = 1, limit: number = 50): Promise<{
    clients: Client[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const offset = (page - 1) * limit;
    const searchPattern = `%${searchTerm}%`;

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total FROM clients 
      WHERE email LIKE ? OR name LIKE ? OR business_name LIKE ?
    `;
    const countResult = await executeQuery<{ total: number }>(countQuery, [searchPattern, searchPattern, searchPattern]);
    const total = countResult[0]?.total || 0;

    // Get clients
    const query = `
      SELECT * FROM clients 
      WHERE email LIKE ? OR name LIKE ? OR business_name LIKE ?
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `;
    
    const rows = await executeQuery<ClientRow>(query, [searchPattern, searchPattern, searchPattern, limit, offset]);
    const clients = rows.map(row => this.mapRowToClient(row));

    return {
      clients,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    };
  }

  // Get client statistics
  static async getStatistics(): Promise<{
    totalClients: number;
    newClientsThisMonth: number;
    clientsWithPurchases: number;
    topComplianceNeeds: Array<{ need: string; count: number }>;
  }> {
    // Total clients
    const totalQuery = 'SELECT COUNT(*) as total FROM clients';
    const totalResult = await executeQuery<{ total: number }>(totalQuery);
    const totalClients = totalResult[0]?.total || 0;

    // New clients this month
    const monthQuery = `
      SELECT COUNT(*) as total FROM clients 
      WHERE created_at >= DATE_SUB(CURRENT_DATE, INTERVAL 1 MONTH)
    `;
    const monthResult = await executeQuery<{ total: number }>(monthQuery);
    const newClientsThisMonth = monthResult[0]?.total || 0;

    // Clients with purchases
    const purchasesQuery = `
      SELECT COUNT(DISTINCT client_id) as total FROM service_purchases
    `;
    const purchasesResult = await executeQuery<{ total: number }>(purchasesQuery);
    const clientsWithPurchases = purchasesResult[0]?.total || 0;

    // Top compliance needs (this would need more complex aggregation in a real implementation)
    const topComplianceNeeds = [
      { need: 'CIPA Company Registration', count: 0 },
      { need: 'BURS Tax Registration', count: 0 },
      { need: 'Trading License', count: 0 }
    ];

    return {
      totalClients,
      newClientsThisMonth,
      clientsWithPurchases,
      topComplianceNeeds
    };
  }

  // Map database row to Client object
  private static mapRowToClient(row: ClientRow): Client {
    return {
      id: row.id,
      email: row.email,
      businessName: row.business_name || undefined,
      phone: row.phone || undefined,
      businessType: row.business_type || undefined,
      contactPreference: row.contact_preference,
      complianceNeeds: row.compliance_needs ? JSON.parse(row.compliance_needs) : [],
      createdAt: row.created_at,
      services: [] // Services would be loaded separately if needed
    };
  }
}