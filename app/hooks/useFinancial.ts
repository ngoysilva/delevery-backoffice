'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { ExchangeRate, Tax } from '@/app/types';
import { EXCHANGE_RATES_DATA, TAXES_DATA } from '@/app/constants';

export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRate[]>(EXCHANGE_RATES_DATA);

  const addRate = (rate: Omit<ExchangeRate, 'id'>) => {
    const newRate: ExchangeRate = {
      ...rate,
      id: Date.now().toString(),
    };
    setRates([...rates, newRate]);
    toast.success('Taux de change ajouté avec succès');
  };

  const updateRate = (id: string, updates: Partial<ExchangeRate>) => {
    setRates(rates.map(r =>
      r.id === id ? { ...r, ...updates } : r
    ));
    toast.success('Taux de change modifié avec succès');
  };

  const deleteRate = (id: string) => {
    setRates(rates.filter(r => r.id !== id));
    toast.success('Taux de change supprimé avec succès');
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

export function useTaxes() {
  const [taxes, setTaxes] = useState<Tax[]>(TAXES_DATA);

  const addTax = (tax: Omit<Tax, 'id'>) => {
    const newTax: Tax = {
      ...tax,
      id: Date.now().toString(),
    };
    setTaxes([...taxes, newTax]);
    toast.success('Taxe ajoutée avec succès');
  };

  const updateTax = (id: string, updates: Partial<Tax>) => {
    setTaxes(taxes.map(t =>
      t.id === id ? { ...t, ...updates } : t
    ));
    toast.success('Taxe modifiée avec succès');
  };

  const deleteTax = (id: string) => {
    setTaxes(taxes.filter(t => t.id !== id));
    toast.success('Taxe supprimée avec succès');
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
