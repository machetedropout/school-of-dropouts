// API route for admin dashboard statistics

import { NextRequest, NextResponse } from 'next/server';
import { ServiceRepository } from '@/lib/database/repositories/ServiceRepository';
import { ClientRepository } from '@/lib/database/repositories/ClientRepository';
import { ServicePurchaseRepository } from '@/lib/database/repositories/ServicePurchaseRepository';

export async function GET(request: NextRequest) {
  try {
    // In production, add authentication check here
    // const isAuthenticated = await checkAdminAuth(request);
    // if (!isAuthenticated) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    // Get statistics from repositories
    const [serviceStats, clientStats, purchaseStats] = await Promise.all([
      ServiceRepository.getStatistics(),
      ClientRepository.getStatistics(),
      ServicePurchaseRepository.getStatistics()
    ]);

    const stats = {
      services: {
        total: serviceStats.totalServices,
        active: serviceStats.activeServices,
        byCategory: serviceStats.servicesByCategory,
        popular: serviceStats.popularServices
      },
      clients: {
        total: clientStats.totalClients,
        newThisMonth: clientStats.newClientsThisMonth,
        withPurchases: clientStats.clientsWithPurchases,
        topComplianceNeeds: clientStats.topComplianceNeeds
      },
      purchases: {
        total: purchaseStats.totalPurchases,
        revenue: purchaseStats.totalRevenue,
        byStatus: purchaseStats.purchasesByStatus,
        byPaymentMethod: purchaseStats.purchasesByPaymentMethod,
        revenueByMonth: purchaseStats.revenueByMonth
      }
    };

    return NextResponse.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Admin stats API error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}