'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Country } from '@/app/types';
import { COUNTRIES_DATA } from '@/app/constants';

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>(COUNTRIES_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleCountryStatus = (id: string) => {
    const country = countries.find(c => c.id === id);
    setCountries(countries.map(c =>
      c.id === id ? { ...c, isActive: !c.isActive } : c
    ));
    toast.success(country?.isActive ? 'Pays désactivé' : 'Pays activé');
  };

  const addCountry = (country: Omit<Country, 'id'>) => {
    const newCountry: Country = {
      ...country,
      id: Date.now().toString(),
    };
    setCountries([...countries, newCountry]);
    toast.success('Pays ajouté avec succès');
  };

  const updateCountry = (id: string, updates: Partial<Country>) => {
    setCountries(countries.map(c =>
      c.id === id ? { ...c, ...updates } : c
    ));
    toast.success('Pays modifié avec succès');
  };

  const deleteCountry = (id: string) => {
    setCountries(countries.filter(c => c.id !== id));
    toast.success('Pays supprimé avec succès');
  };

  return {
    countries,
    loading,
    error,
    toggleCountryStatus,
    addCountry,
    updateCountry,
    deleteCountry,
  };
}
