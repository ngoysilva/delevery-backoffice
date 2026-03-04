/**
 * Services métier pour la logique d'application
 */

import { Package, Country } from '@/app/types';

/**
 * Service de calcul de prix
 */
export const priceService = {
  /**
   * Calcule le prix total avec taxes
   */
  calculateTotal: (basePrice: number, taxRate: number): number => {
    const tax = (basePrice * taxRate) / 100;
    return basePrice + tax;
  },

  /**
   * Calcule la remise
   */
  calculateDiscount: (price: number, discountPercent: number): number => {
    return price - (price * discountPercent) / 100;
  },

  /**
   * Formate le prix pour l'affichage
   */
  formatPrice: (price: number, currency: string = 'BIF'): string => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency === 'BIF' ? 'BIF' : 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  },
};

/**
 * Service de validation
 */
export const validationService = {
  /**
   * Valide un email
   */
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Valide un numéro de téléphone
   */
  isValidPhone: (phone: string): boolean => {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone);
  },

  /**
   * Valide un ICCID
   */
  isValidICCID: (iccid: string): boolean => {
    return /^\d{19,20}$/.test(iccid);
  },
};

/**
 * Service de recherche et filtrage
 */
export const searchService = {
  /**
   * Recherche dans les pays
   */
  filterCountries: (countries: Country[], query: string): Country[] => {
    const lowerQuery = query.toLowerCase();
    return countries.filter(
      (country) =>
        country.name.toLowerCase().includes(lowerQuery) ||
        country.code.toLowerCase().includes(lowerQuery)
    );
  },

  /**
   * Recherche dans les forfaits
   */
  filterPackages: (packages: Package[], query: string): Package[] => {
    const lowerQuery = query.toLowerCase();
    return packages.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(lowerQuery) ||
        pkg.data.toLowerCase().includes(lowerQuery)
    );
  },

  /**
   * Trie les forfaits par prix
   */
  sortPackagesByPrice: (packages: Package[], ascending: boolean = true): Package[] => {
    return [...packages].sort((a, b) => 
      ascending ? a.total - b.total : b.total - a.total
    );
  },
};

/**
 * Service de formatage de dates
 */
export const dateService = {
  /**
   * Formate une date
   */
  formatDate: (date: Date | string, locale: string = 'fr-FR'): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d);
  },

  /**
   * Formate une date avec heure
   */
  formatDateTime: (date: Date | string, locale: string = 'fr-FR'): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  },

  /**
   * Calcule la différence en jours
   */
  daysDifference: (date1: Date | string, date2: Date | string): number => {
    const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
    const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  },

  /**
   * Vérifie si une date est expirée
   */
  isExpired: (date: Date | string): boolean => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d < new Date();
  },
};
