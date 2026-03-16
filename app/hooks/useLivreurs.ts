'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { Livreur } from '@/app/types';
import { livreursApi, LivreurCreatePayload } from '@/app/lib/api/endpoints';

export function useLivreurs() {
  const [livreurs, setLivreurs] = useState<Livreur[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLivreurs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await livreursApi.getAll();
      setLivreurs(res.data as Livreur[]);
    } catch {
      setError('Impossible de charger les livreurs');
      setLivreurs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchLivreurs(); }, [fetchLivreurs]);

  const addLivreur = async (data: LivreurCreatePayload) => {
    try {
      await livreursApi.create(data);
      await fetchLivreurs();
      toast.success('Livreur ajouté avec succès');
    } catch {
      toast.error('Erreur lors de l\'ajout du livreur');
    }
  };

  const updateLivreur = async (id: string, data: Partial<LivreurCreatePayload>) => {
    try {
      await livreursApi.update(id, data);
      await fetchLivreurs();
      toast.success('Livreur modifié avec succès');
    } catch {
      toast.error('Erreur lors de la modification du livreur');
    }
  };

  const deleteLivreur = async (id: string) => {
    try {
      await livreursApi.delete(id);
      await fetchLivreurs();
      toast.success('Livreur supprimé avec succès');
    } catch {
      toast.error('Erreur lors de la suppression du livreur');
    }
  };

  return { livreurs, loading, error, addLivreur, updateLivreur, deleteLivreur, refetch: fetchLivreurs };
}
