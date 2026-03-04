'use client';

import { useState, useEffect } from 'react';

/**
 * Hook pour gérer l'état de chargement des pages
 */
export function usePageLoading(initialLoading: boolean = true, delay: number = 500) {
  const [isLoading, setIsLoading] = useState(initialLoading);

  useEffect(() => {
    if (initialLoading) {
      // Simule un temps de chargement minimal pour UX
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [initialLoading, delay]);

  return {
    isLoading,
    setIsLoading,
    startLoading: () => setIsLoading(true),
    stopLoading: () => setIsLoading(false),
  };
}
