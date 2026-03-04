'use client';

import React from 'react';
import { Search, Wifi, Image as ImageIcon } from 'lucide-react';
import { Button, Switch, IconButton, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Image from 'next/image';

interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  isActive: boolean;
  coverage: string;
  coverageImage?: string;
}

interface CataloguePaysProps {
  countries: Country[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onToggleStatus: (id: string) => void;
  onAddClick: () => void;
}

export default function CataloguePays({
  countries,
  searchQuery,
  onSearchChange,
  onToggleStatus,
  onAddClick,
}: CataloguePaysProps) {
  return (
    <div className="px-8 pt-6 pb-10 bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      {/* Header avec bouton */}
      <div className="flex justify-between items-center mb-8">
        <div>
        <h2 className="text-md font-bold text-gray-900 mb-0">
            Catalogue des pays
          </h2>
          <p className="text-gray-500 text-xs">
            Gérez les pays disponibles pour vos forfaits eSIM
          </p>
        </div>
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
          Ajouter un pays
        </Button>
      </div>

      {/* Barre de recherche améliorée */}
      <div className="relative mb-8 max-w-2xl">
        <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
          <Search className="text-gray-400 w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder="Rechercher un pays..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-6 py-2 bg-white border border-gray-200 rounded-md text-gray-900 placeholder-gray-400 placeholder:text-xs
                   focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                 transition-all duration-200 text-base"
        />
      </div>

      {/* Grille de cartes pays */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {countries.map((country) => (
          <div
            key={country.id}
            className="group bg-white rounded-md border border-gray-100 hover:border-gray-200 
                    hover:shadow-2xl transition-all duration-300 overflow-hidden
                     transform "
          >
            <div className="p-6">
              {/* Header de la carte */}
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-4">
                  {/* Drapeau en cercle avec ombre */}
                  <div className="w-10 h-10 rounded-md bg-gradient-to-br from-gray-50 to-gray-100 
                                flex items-center justify-center shadow-md overflow-hidden
                                group-hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src={country.flag}
                      alt={`Drapeau ${country.name}`}
                      className="w-full h-full object-cover"
                      width={30}
                      height={30}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-0.5">
                      {country.name}
                    </h3>
                    <p className="text-sm font-medium text-gray-500">
                      {country.code}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {/* Switch Material UI */}
                  <Switch
                    checked={country.isActive}
                    onChange={() => onToggleStatus(country.id)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#10B981',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#10B981',
                      },
                    }}
                  />
                  {/* Bouton edit Material UI */}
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

              {/* Badge de statut */}
              <div className="mb-5">
                <Chip
                  label={country.isActive ? 'Actif' : 'Inactif'}
                  size="small"
                  sx={{
                    bgcolor: country.isActive ? '#D1FAE5' : '#FEE2E2',
                    color: country.isActive ? '#065F46' : '#991B1B',
                    fontWeight: 600,
                    fontSize: '12px',
                    height: '28px',
                    borderRadius: '8px',
                    '& .MuiChip-label': {
                      px: 2,
                    },
                  }}
                />
              </div>

              {/* Séparateur */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-5" />

              {/* Couverture réseau */}
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 p-2 bg-blue-50 rounded-lg">
                    <Wifi className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Couverture réseau
                    </p>
                    <p className="text-sm text-gray-900 font-medium leading-relaxed">
                      {country.coverage}
                    </p>
                  </div>
                </div>

                {country.coverageImage && (
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <ImageIcon className="w-4 h-4 text-gray-400" />
                    <p className="text-xs text-gray-500">
                      Carte de couverture disponible
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Barre de couleur en bas */}
            <div 
              className={`h-1.5 ${
                country.isActive 
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                  : 'bg-gradient-to-r from-gray-300 to-gray-400'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
