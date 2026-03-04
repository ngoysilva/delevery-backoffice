'use client';

import React from 'react';
import { TrendingUp, Receipt, Globe, CreditCard, DollarSign, ArrowRightLeft } from 'lucide-react';
import { Button, IconButton, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

interface ExchangeRate {
  id: string;
  from: string;
  to: string;
  rate: number;
  lastUpdated: string;
}

interface Tax {
  id: string;
  country: string;
  name: string;
  rate: number;
}

interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  isActive: boolean;
  coverage: string;
  coverageImage?: string;
}

interface Package {
  id: string;
  name: string;
  data: string;
  validityDays: number;
  maxSpeed: string;
  benefits: string[];
  basePrice: number;
  tax: number;
  total: number;
  isMostPopular: boolean;
  countryId: string;
  simTypes: ('eSIM' | 'Physical' | 'Both')[];
}

interface TarifsDevisesProps {
  exchangeRates: ExchangeRate[];
  taxes: Tax[];
  countries: Country[];
  packages: Package[];
  onAddExchangeClick: () => void;
  onAddTaxClick: () => void;
}

export default function TarifsDevises({
  exchangeRates,
  taxes,
  countries,
  packages,
  onAddExchangeClick,
  onAddTaxClick,
}: TarifsDevisesProps) {
  return (
    <div className="px-8 pt-6 pb-10 bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
         <h2 className="text-md font-bold text-gray-900 mb-0">
            Tarifs & Devises
          </h2>
          <p className="text-gray-500 text-xs">
            Gérez vos taux de change et taxes par pays
          </p>
        </div>
        <div className="flex gap-3">
             <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={onAddTaxClick}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '5px',
            px: 2,
            py: 1.2,
            fontSize: '12px',
          }}
        >
        Ajouter une taxe
        </Button>
           <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddExchangeClick}
          sx={{
            bgcolor: '#101936',
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '5px',
            px: 2,
            py: 1.2,
            fontSize: '12px',
          }}
        >
        Ajouter un taux
        </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Taux de change */}
        <div className="group bg-white border border-gray-100 duration-300">
          <div className="px-6 py-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3">
                <ArrowRightLeft className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900">
                  Gestion des taux de change
                </h3>
                <p className="text-xs text-gray-500">
                  {exchangeRates.length} taux configuré{exchangeRates.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-3">
              {exchangeRates.map((rate) => (
                <div
                  key={rate.id}
                  className="group/item relative overflow-hidden bg-gradient-to-br from-gray-50 to-white rounded-md border border-gray-200 
                           hover:border-blue-200 hover:shadow-md transition-all duration-300 p-5"
                >
                  {/* Background accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-[0.03] rounded-full -mr-16 -mt-16 
                                group-hover/item:opacity-[0.06] transition-opacity" />
                  
                  <div className="relative flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-blue-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-gray-900">{rate.from}</span>
                          <ArrowRightLeft className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-bold text-gray-900">{rate.to}</span>
                        </div>
                        <p className="text-xs text-gray-500 font-medium">
                          Mis à jour: {rate.lastUpdated}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="px-4 py-2 bg-primary rounded-md shadow-md">
                          <p className="text-xs font-black text-white">{rate.rate}</p>
                        </div>
                      </div>
                      <IconButton 
                        size="small"
                        sx={{
                          color: '#6B7280',
                          '&:hover': {
                            bgcolor: '#F3F4F6',
                            color: '#111827',
                          },
                        }}
                      >
                        <EditOutlinedIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Taxes */}
        <div className="group bg-white border border-gray-100 duration-300">
          <div className="px-6 py-2 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="">
                <Receipt className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900">
                  Taxes par pays
                </h3>
                <p className="text-xs text-gray-500">
                  {taxes.length} taxe{taxes.length > 1 ? 's' : ''} configurée{taxes.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-3">
              {taxes.map((tax) => (
                <div
                  key={tax.id}
                  className="group/item relative overflow-hidden bg-gradient-to-br from-gray-50 to-white rounded-md border border-gray-200 
                           hover:border-amber-200 hover:shadow-md transition-all duration-300 p-5"
                >
                  {/* Background accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500 opacity-[0.03] rounded-full -mr-16 -mt-16 
                                group-hover/item:opacity-[0.06] transition-opacity" />
                  
                  <div className="relative flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-amber-100 rounded-lg">
                        <Receipt className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className=''>
                        <h4 className="text-md font-bold text-gray-900 mb-0.5">
                          {tax.country}
                        </h4>
                        <p className="text-xs text-gray-600 font-medium">{tax.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Chip
                        label={`${tax.rate}%`}
                        sx={{
                          bgcolor: '#FEF3C7',
                          color: '#92400E',
                          fontWeight: 700,
                          fontSize: '12px',
                          height: '40px',
                          borderRadius: '7px',
                          px: 1,
                          '& .MuiChip-label': {
                            px: 2,
                          },
                        }}
                      />
                      <IconButton 
                        size="small"
                        sx={{
                          color: '#6B7280',
                          '&:hover': {
                            bgcolor: '#F3F4F6',
                            color: '#111827',
                          },
                        }}
                      >
                        <EditOutlinedIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
