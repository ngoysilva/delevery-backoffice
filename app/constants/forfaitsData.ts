import { Country, Package, ExchangeRate, Tax } from '@/app/types';

/**
 * Données mockées pour les forfaits
 */

export const COUNTRIES_DATA: Country[] = [
  {
    id: '1',
    name: 'Burundi',
    code: 'BDI',
    flag: 'https://flagcdn.com/bi.svg',
    isActive: true,
    coverage: 'Econet Leo, Lumitel, Smart Mobile',
  },
  {
    id: '2',
    name: 'France',
    code: 'FRA',
    flag: 'https://flagcdn.com/fr.svg',
    isActive: true,
    coverage: 'Orange, SFR, Bouygues, Free',
  },
  {
    id: '3',
    name: 'États-Unis',
    code: 'USA',
    flag: 'https://flagcdn.com/us.svg',
    isActive: false,
    coverage: 'AT&T, Verizon, T-Mobile',
  },
];

export const PACKAGES_DATA: Package[] = [
  {
    id: '1',
    name: 'Starter',
    data: '5GB',
    validityDays: 30,
    maxSpeed: '50 Mbps',
    benefits: ['Appels illimités', 'SMS illimités', 'Roaming gratuit'],
    basePrice: 15000,
    tax: 2700,
    total: 17700,
    isMostPopular: false,
    countryId: '1',
    simTypes: ['eSIM'],
  },
  {
    id: '2',
    name: 'Premium',
    data: '20GB',
    validityDays: 30,
    maxSpeed: '100 Mbps',
    benefits: ['Appels illimités', 'SMS illimités', 'Roaming gratuit', '5G inclus'],
    basePrice: 35000,
    tax: 6300,
    total: 41300,
    isMostPopular: true,
    countryId: '1',
    simTypes: ['eSIM', 'Physical'],
  },
];

export const EXCHANGE_RATES_DATA: ExchangeRate[] = [
  { id: '1', from: 'BIF', to: 'USD', rate: 0.00035, lastUpdated: '2026-02-04' },
  { id: '2', from: 'USD', to: 'BIF', rate: 2850, lastUpdated: '2026-02-04' },
];

export const TAXES_DATA: Tax[] = [
  { id: '1', country: 'Burundi', name: 'OBR', rate: 18 },
];
