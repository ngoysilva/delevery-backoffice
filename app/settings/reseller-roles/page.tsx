'use client';

import React from 'react';
import { Shield, Lock } from 'lucide-react';

export default function ResellerRoles() {
  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-white min-h-full">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          Reseller Roles & Permissions
        </h1>
        <p className="text-gray-600">
          Gérez les rôles et permissions des revendeurs
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <Shield className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            Rôles & Permissions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-md transition-all">
            <Lock className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Admin</h3>
            <p className="text-sm text-gray-600">Accès complet à toutes les fonctionnalités</p>
          </div>
          <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-md transition-all">
            <Lock className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Manager</h3>
            <p className="text-sm text-gray-600">Gestion des clients et forfaits</p>
          </div>
          <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-md transition-all">
            <Lock className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Support</h3>
            <p className="text-sm text-gray-600">Support client uniquement</p>
          </div>
        </div>
      </div>
    </div>
  );
}
