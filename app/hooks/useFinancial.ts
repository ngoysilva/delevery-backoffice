'use client';

import { useState } from 'react';
import { ExchangeRate, Tax } from '@/app/types';
import { EXCHANGE_RATES_DATA, TAXES_DATA } from '@/app/constants';

/**
 * Hook pour gérer les taux de change
 */
export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRate[]>(EXCHANGE_RATES_DATA);

  const addRate = (rate: Omit<ExchangeRate, 'id'>) => {
    const newRate: ExchangeRate = {
      ...rate,
      id: Date.now().toString(),
    };
    setRates([...rates, newRate]);
  };

  const updateRate = (id: string, updates: Partial<ExchangeRate>) => {
    setRates(rates.map(r => 
      r.id === id ? { ...r, ...updates } : r
    ));
  };

  const deleteRate = (id: string) => {
    setRates(rates.filter(r => r.id !== id));
  };

  const convert = (amount: number, from: string, to: string): number => {
    const rate = rates.find(r => r.from === from && r.to === to);
    return rate ? amount * rate.rate : amount;
  };

  return {
    rates,
    addRate,
    updateRate,
    deleteRate,
    convert,
  };
}

/**
 * Hook pour gérer les taxes
 */
export function useTaxes() {
  const [taxes, setTaxes] = useState<Tax[]>(TAXES_DATA);

  const addTax = (tax: Omit<Tax, 'id'>) => {
    const newTax: Tax = {
      ...tax,
      id: Date.now().toString(),
    };
    setTaxes([...taxes, newTax]);
  };

  const updateTax = (id: string, updates: Partial<Tax>) => {
    setTaxes(taxes.map(t => 
      t.id === id ? { ...t, ...updates } : t
    ));
  };

  const deleteTax = (id: string) => {
    setTaxes(taxes.filter(t => t.id !== id));
  };

  const calculateTax = (amount: number, country: string): number => {
    const tax = taxes.find(t => t.country === country);
    return tax ? (amount * tax.rate) / 100 : 0;
  };

  return {
    taxes,
    addTax,
    updateTax,
    deleteTax,
    calculateTax,
  };
}
