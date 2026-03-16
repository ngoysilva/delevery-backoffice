'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { FoodCategory, CategoryStats } from '@/app/types';
import { categoriesApi } from '@/app/lib/api/endpoints';
import { CATEGORIES_DATA } from '@/app/constants';

export function useCategories() {
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [stats, setStats] = useState<CategoryStats>({ total: 0, active: 0, inactive: 0, suspended: 0, totalFoods: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      const res = await categoriesApi.getStats();
      setStats(res.data as CategoryStats);
    } catch {
      // stats non critiques
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await categoriesApi.getAll();
      setCategories(res.data as FoodCategory[]);
      await fetchStats();
    } catch {
      setError('Impossible de charger les catégories');
      setCategories(CATEGORIES_DATA);
    } finally {
      setLoading(false);
    }
  }, [fetchStats]);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const addCategory = async (category: { nom: string; image: string }) => {
    try {
      await categoriesApi.create(category);
      await fetchCategories();
      toast.success('Catégorie ajoutée avec succès');
    } catch {
      toast.error('Erreur lors de l\'ajout de la catégorie');
      const newCategory: FoodCategory = {
        ...category,
        _id: Date.now().toString(),
        status: 'inactive',
        foodCount: 0,
        createdAt: new Date().toISOString(),
      };
      setCategories(prev => [...prev, newCategory]);
    }
  };

  const updateCategory = async (id: string, updates: Partial<FoodCategory>) => {
    try {
      await categoriesApi.update(id, updates);
      await fetchCategories();
      toast.success('Catégorie modifiée avec succès');
    } catch {
      toast.error('Erreur lors de la modification de la catégorie');
      setCategories(prev => prev.map(c => c._id === id ? { ...c, ...updates } : c));
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await categoriesApi.delete(id);
      await fetchCategories();
      toast.success('Catégorie supprimée avec succès');
    } catch {
      toast.error('Erreur lors de la suppression de la catégorie');
      setCategories(prev => prev.filter(c => c._id !== id));
    }
  };

  const toggleStatus = async (id: string, status: 'active' | 'suspended') => {
    try {
      await categoriesApi.toggleStatus(id, status);
      await fetchCategories();
      toast.success(status === 'active' ? 'Catégorie activée' : 'Catégorie suspendue');
    } catch {
      toast.error('Erreur lors du changement de statut');
      setCategories(prev =>
        prev.map(c => c._id === id ? { ...c, status } : c),
      );
    }
  };

  const syncFoodCounts = async () => {
    try {
      await categoriesApi.syncFoodCounts();
      await fetchCategories();
      toast.success('Compteurs synchronisés');
    } catch {
      toast.error('Erreur lors de la synchronisation');
    }
  };

  return {
    categories,
    stats,
    loading,
    error,
    addCategory,
    updateCategory,
    deleteCategory,
    toggleStatus,
    syncFoodCounts,
    refetch: fetchCategories,
  };
}
