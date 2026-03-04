'use client';

import React from 'react';
import { Plus, Star, Edit, Calendar, Gauge, CreditCard, CheckCircle } from 'lucide-react';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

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

interface CatalogueForfaitsProps {
  packages: Package[];
  onAddClick: () => void;
}

export default function CatalogueForfaits({
  packages,
  onAddClick,
}: CatalogueForfaitsProps) {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
      <h2 className="text-md font-bold text-gray-900 mb-0">
          Catalogue des forfaits
        </h2>
         <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddClick}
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
          Créer un forfait
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`bg-white rounded-xl relative hover:shadow-2xl transition-all duration-300 ${
              pkg.isMostPopular ? 'border-2 border-primary' : 'border border-gray-200'
            }`}
          >
            {pkg.isMostPopular && (
              <div className="absolute -top-3 right-5 bg-primary text-gray-100 px-3 py-1 rounded-lg font-medium text-xs flex items-center gap-1 shadow-lg">
                Most Popular
              </div>
            )}

            <div className={`p-6 ${pkg.isMostPopular ? 'pt-8' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{pkg.name}</h3>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 mb-4 text-center">
                <h4 className="text-4xl font-black text-gray-900 mb-1">{pkg.data}</h4>
                <p className="text-sm text-gray-600">de données mobiles</p>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-900" />
                  <p className="text-sm text-gray-600">
                    Validité: <span className="text-gray-900 font-semibold">{pkg.validityDays} jours</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-gray-900" />
                  <p className="text-sm text-gray-600">
                    Vitesse max: <span className="text-gray-900 font-semibold">{pkg.maxSpeed}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-gray-900" />
                  <p className="text-sm text-gray-600">
                    Compatible: <span className="text-gray-900 font-semibold">{pkg.simTypes.join(', ')}</span>
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-4">
                <p className="text-sm text-gray-600 font-semibold mb-2">Avantages inclus:</p>
                <div className="space-y-1">
                  {pkg.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <p className="text-sm text-gray-600">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <p className="text-sm text-gray-600">Prix de base</p>
                    <p className="text-sm text-gray-900 font-semibold">
                      {pkg.basePrice.toLocaleString()} BIF
                    </p>
                  </div>
                  <div className="flex justify-between mb-2">
                    <p className="text-sm text-gray-600">Taxe (18% OBR)</p>
                    <p className="text-sm text-gray-900 font-semibold">
                      {pkg.tax.toLocaleString()} BIF
                    </p>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex justify-between">
                      <p className="text-lg text-gray-900 font-bold">Total</p>
                      <p className="text-lg text-gray-900 font-bold">
                        {pkg.total.toLocaleString()} BIF
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
