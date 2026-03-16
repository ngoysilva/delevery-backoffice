'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { FoodItem } from '@/app/types';
import { foodsApi } from '@/app/lib/api/endpoints';
import { FOOD_ITEMS_DATA } from '@/app/constants';

export function useFoodItems() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFoods = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await foodsApi.getAll();
      setFoods(res.data as FoodItem[]);
    } catch {
      setError('Impossible de charger les plats');
      setFoods(FOOD_ITEMS_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchFoods(); }, [fetchFoods]);

  const addFood = async (food: Omit<FoodItem, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await foodsApi.create(food);
      await fetchFoods();
      toast.success('Plat ajouté avec succès');
    } catch {
      toast.error('Erreur lors de l\'ajout du plat');
      const newFood: FoodItem = { ...food, _id: Date.now().toString(), createdAt: new Date().toISOString() };
      setFoods(prev => [...prev, newFood]);
    }
  };

  const updateFood = async (id: string, updates: Partial<FoodItem>) => {
    try {
      await foodsApi.update(id, updates);
      await fetchFoods();
      toast.success('Plat modifié avec succès');
    } catch {
      toast.error('Erreur lors de la modification du plat');
      setFoods(prev => prev.map(f => f._id === id ? { ...f, ...updates } : f));
    }
  };

  const deleteFood = async (id: string) => {
    try {
      await foodsApi.delete(id);
      await fetchFoods();
      toast.success('Plat supprimé avec succès');
    } catch {
      toast.error('Erreur lors de la suppression du plat');
      setFoods(prev => prev.filter(f => f._id !== id));
    }
  };

  const toggleAvailability = async (id: string) => {
    const food = foods.find(f => f._id === id);
    if (food) {
      await updateFood(id, { isAvailable: !food.isAvailable });
    }
  };

  return { foods, loading, error, addFood, updateFood, deleteFood, toggleAvailability, refetch: fetchFoods };
}
