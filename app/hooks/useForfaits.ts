'use client';

import { useState } from 'react';
import { Package } from '@/app/types';
import { PACKAGES_DATA } from '@/app/constants';

/**
 * Hook pour gérer les forfaits
 */
export function useForfaits() {
  const [packages, setPackages] = useState<Package[]>(PACKAGES_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPackage = (packageData: Omit<Package, 'id'>) => {
    const newPackage: Package = {
      ...packageData,
      id: Date.now().toString(),
    };
    setPackages([...packages, newPackage]);
  };

  const updatePackage = (id: string, updates: Partial<Package>) => {
    setPackages(packages.map(p => 
      p.id === id ? { ...p, ...updates } : p
    ));
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  const toggleMostPopular = (id: string) => {
    setPackages(packages.map(p => ({
      ...p,
      isMostPopular: p.id === id,
    })));
  };

  const getPackagesByCountry = (countryId: string) => {
    return packages.filter(p => p.countryId === countryId);
  };

  return {
    packages,
    loading,
    error,
    addPackage,
    updatePackage,
    deletePackage,
    toggleMostPopular,
    getPackagesByCountry,
  };
}
