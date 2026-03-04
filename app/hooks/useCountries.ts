'use client';

import { useState } from 'react';
import { Country } from '@/app/types';
import { COUNTRIES_DATA } from '@/app/constants';

/**
 * Hook pour gérer les pays
 */
export function useCountries() {
  const [countries, setCountries] = useState<Country[]>(COUNTRIES_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleCountryStatus = (id: string) => {
    setCountries(countries.map(c => 
      c.id === id ? { ...c, isActive: !c.isActive } : c
    ));
  };

  const addCountry = (country: Omit<Country, 'id'>) => {
    const newCountry: Country = {
      ...country,
      id: Date.now().toString(),
    };
    setCountries([...countries, newCountry]);
  };

  const updateCountry = (id: string, updates: Partial<Country>) => {
    setCountries(countries.map(c => 
      c.id === id ? { ...c, ...updates } : c
    ));
  };

  const deleteCountry = (id: string) => {
    setCountries(countries.filter(c => c.id !== id));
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
