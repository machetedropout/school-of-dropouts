// Simple admin interface for service management

'use client'

import { useState, useEffect } from 'react';
import { Card, Button, LoadingSpinner } from '@/components/ui';
import { ServiceRepository } from '@/lib/database/repositories/ServiceRepository';
import { ClientRepository } from '@/lib/database/repositories/ClientRepository';
import { ServicePurchaseRepository } from '@/lib/database/repositories/ServicePurchaseRepository';

interface DashboardStats {
  services: {
    total: number;
    active: number;
    byCategory: Record<string, number>;
  };
  clients: {
    total: number;
    newThisMonth: number;
    withPurchases: number;
  };
  purchases: {
    total: number;
    revenue: number;
    byStatus: Record<string, number>;
  };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      
      // In a real implementation, this would call API endpoints
      // For now, we'll show mock data
      const mockStats: DashboardStats = {
        services: {
          total: 6,
          active: 6,
          byCategory: {
            start: 4,
            scale: 2,
            resources: 0
          }
        },
        clients: {
          total: 0,
          newThisMonth: 0,
          withPurchases: 0
        },
        purchases: {
          total: 0,
          revenue: 0,
          byStatus: {
            pending: 0,
            paid: 0,
            'in-progress': 0,
            completed: 0
          }
        }
      };

      setStats(mockStats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={loadDashboardStats}>Retry</Button>
        </Card>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">School of Dropouts - Service Management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Services Stats */}
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stats.services.total}</div>
              <div className="text-sm text-gray-600">Total Services</div>
              <div className="text-xs text-green-600 mt-1">
                {stats.services.active} active
              </div>
            </div>
          </Card>

          {/* Clients Stats */}
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{stats.clients.total}</div>
              <div className="text-sm text-gray-600">Total Clients</div>
              <div className="text-xs text-blue-600 mt-1">
                {stats.clients.newThisMonth} new this month
              </div>
            </div>
          </Card>

          {/* Purchases Stats */}
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{stats.purchases.total}</div>
              <div className="text-sm text-gray-600">Total Purchases</div>
              <div className="text-xs text-green-600 mt-1">
                P{stats.purchases.revenue.toLocaleString()} revenue
              </div>
            </div>
          </Card>

          {/* Active Purchases */}
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {stats.purchases.byStatus['in-progress'] || 0}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
              <div className="text-xs text-gray-500 mt-1">
                {stats.purchases.byStatus.pending || 0} pending
              </div>
            </div>
          </Card>
        </div>

        {/* Services by Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Services by Category</h3>
            <div className="space-y-3">
              {Object.entries(stats.services.byCategory).map(([category, count]) => (
                <div key={category} className="flex justify-between items-center">
                  <span className="capitalize text-gray-700">{category}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Purchase Status</h3>
            <div className="space-y-3">
              {Object.entries(stats.purchases.byStatus).map(([status, count]) => (
                <div key={status} className="flex justify-between items-center">
                  <span className="capitalize text-gray-700">{status.replace('-', ' ')}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="primary" className="w-full">
              View All Services
            </Button>
            <Button variant="secondary" className="w-full">
              Manage Clients
            </Button>
            <Button variant="outline" className="w-full">
              Export Data
            </Button>
          </div>
        </Card>

        {/* Database Status */}
        <Card className="mt-6">
          <h3 className="text-lg font-semibold mb-4">System Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
              <div className="text-sm font-medium">Database</div>
              <div className="text-xs text-gray-600">Connected</div>
            </div>
            <div className="text-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
              <div className="text-sm font-medium">Payment Gateway</div>
              <div className="text-xs text-gray-600">Active</div>
            </div>
            <div className="text-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
              <div className="text-sm font-medium">Email Service</div>
              <div className="text-xs text-gray-600">Operational</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}