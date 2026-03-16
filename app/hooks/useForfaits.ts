'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Package } from '@/app/types';
import { PACKAGES_DATA } from '@/app/constants';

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
    toast.success('Forfait ajouté avec succès');
  };

  const updatePackage = (id: string, updates: Partial<Package>) => {
    setPackages(packages.map(p =>
      p.id === id ? { ...p, ...updates } : p
    ));
    toast.success('Forfait modifié avec succès');
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
    toast.success('Forfait supprimé avec succès');
  };

  const toggleMostPopular = (id: string) => {
    setPackages(packages.map(p => ({
      ...p,
      isMostPopular: p.id === id,
    })));
    toast.success('Forfait mis en avant');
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
