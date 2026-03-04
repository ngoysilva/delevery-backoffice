'use client';

import { useState, useEffect, useCallback } from 'react';
import { FoodOrder } from '@/app/types';
import { ordersApi } from '@/app/lib/api/endpoints';
import { FOOD_ORDERS_DATA } from '@/app/constants';

export function useFoodOrders() {
  const [orders, setOrders] = useState<FoodOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await ordersApi.getAll();
      setOrders(res.data as FoodOrder[]);
    } catch {
      setError('Impossible de charger les commandes');
      setOrders(FOOD_ORDERS_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const confirmDelivery = async (id: string) => {
    try {
      await ordersApi.confirmDelivery(id);
      await fetchOrders();
    } catch {
      setOrders(prev => prev.map(o =>
        o._id === id ? { ...o, status: 'delivered' as const, deliveredAt: new Date().toISOString() } : o
      ));
    }
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    totalRevenue: orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + o.total, 0),
  };

  return { orders, loading, error, confirmDelivery, stats, refetch: fetchOrders };
}
