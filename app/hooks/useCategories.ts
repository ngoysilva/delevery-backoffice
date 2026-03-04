'use client';

import { useState, useEffect, useCallback } from 'react';
import { FoodCategory } from '@/app/types';
import { categoriesApi } from '@/app/lib/api/endpoints';
import { CATEGORIES_DATA } from '@/app/constants';

export function useCategories() {
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await categoriesApi.getAll();
      setCategories(res.data as FoodCategory[]);
    } catch {
      setError('Impossible de charger les catégories');
      setCategories(CATEGORIES_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const addCategory = async (category: { nom: string; image: string }) => {
    try {
      await categoriesApi.create(category);
      await fetchCategories();
    } catch {
      const newCategory: FoodCategory = { ...category, _id: Date.now().toString(), createdAt: new Date().toISOString() };
      setCategories(prev => [...prev, newCategory]);
    }
  };

  const updateCategory = async (id: string, updates: Partial<FoodCategory>) => {
    try {
      await categoriesApi.update(id, updates);
      await fetchCategories();
    } catch {
      setCategories(prev => prev.map(c => c._id === id ? { ...c, ...updates } : c));
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await categoriesApi.delete(id);
      await fetchCategories();
    } catch {
      setCategories(prev => prev.filter(c => c._id !== id));
    }
  };

  return { categories, loading, error, addCategory, updateCategory, deleteCategory, refetch: fetchCategories };
}
