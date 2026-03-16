'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { FoodOrder } from '@/app/types';
import { ordersApi } from '@/app/lib/api/endpoints';
import { FOOD_ORDERS_DATA } from '@/app/constants';

const STATUS_LABELS: Record<string, string> = {
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  en_route: 'En route',
  delivered: 'Livrée',
};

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

  const updateStatus = async (id: string, status?: string) => {
    try {
      await ordersApi.updateStatus(id, status);
      await fetchOrders();
      const label = status ? STATUS_LABELS[status] || status : 'suivant';
      toast.success(`Commande passée en "${label}"`);
    } catch (e) {
      toast.error('Erreur lors du changement de statut');
      console.error('Failed to update status', e);
    }
  };

  const assignDelivery = async (orderId: string, deliveryPersonId: string) => {
    try {
      await ordersApi.assignDelivery(orderId, deliveryPersonId);
      await fetchOrders();
      toast.success('Livreur assigné avec succès');
    } catch {
      toast.error('Erreur lors de l\'assignation du livreur');
    }
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    en_route: orders.filter(o => o.status === 'en_route').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    totalRevenue: orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + o.total, 0),
  };

  return { orders, loading, error, updateStatus, assignDelivery, stats, refetch: fetchOrders };
}
