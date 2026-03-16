'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { Promo } from '@/app/types';
import { promosApi } from '@/app/lib/api/endpoints';
import { PROMOS_DATA } from '@/app/constants';

export function usePromos() {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPromos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await promosApi.getAll();
      setPromos(res.data as Promo[]);
    } catch {
      setError('Impossible de charger les promotions');
      setPromos(PROMOS_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPromos(); }, [fetchPromos]);

  const addPromo = async (promo: Omit<Promo, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await promosApi.create(promo);
      await fetchPromos();
      toast.success('Promotion ajoutée avec succès');
    } catch {
      toast.error('Erreur lors de l\'ajout de la promotion');
      const newPromo: Promo = { ...promo, _id: Date.now().toString(), createdAt: new Date().toISOString() };
      setPromos(prev => [...prev, newPromo]);
    }
  };

  const updatePromo = async (id: string, updates: Partial<Promo>) => {
    try {
      await promosApi.update(id, updates);
      await fetchPromos();
      toast.success('Promotion modifiée avec succès');
    } catch {
      toast.error('Erreur lors de la modification de la promotion');
      setPromos(prev => prev.map(p => p._id === id ? { ...p, ...updates } : p));
    }
  };

  const deletePromo = async (id: string) => {
    try {
      await promosApi.delete(id);
      await fetchPromos();
      toast.success('Promotion supprimée avec succès');
    } catch {
      toast.error('Erreur lors de la suppression de la promotion');
      setPromos(prev => prev.filter(p => p._id !== id));
    }
  };

  const toggleActive = async (id: string) => {
    const promo = promos.find(p => p._id === id);
    if (promo) {
      await updatePromo(id, { isActive: !promo.isActive });
    }
  };

  return { promos, loading, error, addPromo, updatePromo, deletePromo, toggleActive, refetch: fetchPromos };
}
