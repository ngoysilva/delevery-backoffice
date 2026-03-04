'use client';

import { useState, useEffect, useCallback } from 'react';
import { PaymentMethod } from '@/app/types';
import { paymentMethodsApi } from '@/app/lib/api/endpoints';
import { PAYMENT_METHODS_DATA } from '@/app/constants';

export function usePaymentMethods() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPaymentMethods = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await paymentMethodsApi.getAll();
      setPaymentMethods(res.data as PaymentMethod[]);
    } catch {
      setError('Impossible de charger les méthodes de paiement');
      setPaymentMethods(PAYMENT_METHODS_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPaymentMethods(); }, [fetchPaymentMethods]);

  const addPaymentMethod = async (pm: Omit<PaymentMethod, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await paymentMethodsApi.create(pm);
      await fetchPaymentMethods();
    } catch {
      const newPm: PaymentMethod = { ...pm, _id: Date.now().toString(), createdAt: new Date().toISOString() };
      setPaymentMethods(prev => [...prev, newPm]);
    }
  };

  const updatePaymentMethod = async (id: string, updates: Partial<PaymentMethod>) => {
    try {
      await paymentMethodsApi.update(id, updates);
      await fetchPaymentMethods();
    } catch {
      setPaymentMethods(prev => prev.map(pm => pm._id === id ? { ...pm, ...updates } : pm));
    }
  };

  const deletePaymentMethod = async (id: string) => {
    try {
      await paymentMethodsApi.delete(id);
      await fetchPaymentMethods();
    } catch {
      setPaymentMethods(prev => prev.filter(pm => pm._id !== id));
    }
  };

  const toggleActive = async (id: string) => {
    const pm = paymentMethods.find(p => p._id === id);
    if (pm) {
      await updatePaymentMethod(id, { isActive: !pm.isActive });
    }
  };

  return { paymentMethods, loading, error, addPaymentMethod, updatePaymentMethod, deletePaymentMethod, toggleActive, refetch: fetchPaymentMethods };
}
