'use client';

import React from 'react';
import { Users, Plus } from 'lucide-react';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

export default function ResellerUsers() {
  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-white min-h-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Reseller Users
          </h1>
          <p className="text-gray-600">
            Gérez les utilisateurs de votre compte revendeur
          </p>
        </div>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: '#101936',
            '&:hover': { 
              bgcolor: '#0F1730',
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 16px rgba(16, 25, 54, 0.2)',
            },
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '12px',
            px: 3,
            py: 1.5,
            fontSize: '15px',
            boxShadow: '0 4px 12px rgba(16, 25, 54, 0.15)',
            transition: 'all 0.3s ease',
          }}
        >
          Ajouter un utilisateur
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-100 rounded-xl">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            Utilisateurs revendeur
          </h2>
        </div>
        <p className="text-gray-600">
          La liste des utilisateurs sera affichée ici.
        </p>
      </div>
    </div>
  );
}
