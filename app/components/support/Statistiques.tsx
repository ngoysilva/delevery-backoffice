import React from 'react'
import { Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function Statistiques() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Statistiques Support</h2>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Temps moyen résolution</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">4.2h</p>
              <p className="text-xs text-green-600 mt-1">↓ 15% vs mois dernier</p>
            </div>
            <Clock className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Taux de satisfaction</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">94%</p>
              <p className="text-xs text-green-600 mt-1">↑ 3% vs mois dernier</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tickets ouverts</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">23</p>
              <p className="text-xs text-orange-600 mt-1">↑ 5 vs hier</p>
            </div>
            <AlertCircle className="w-8 h-8 text-orange-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tickets résolus (30j)</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">847</p>
              <p className="text-xs text-green-600 mt-1">↑ 12% vs période précédente</p>
            </div>
            <CheckCircle className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-4">Répartition par statut</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Ouverts</span>
                <span className="text-sm font-medium">23 (15%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">En cours</span>
                <span className="text-sm font-medium">45 (30%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Résolus</span>
                <span className="text-sm font-medium">67 (45%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Fermés</span>
                <span className="text-sm font-medium">15 (10%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gray-600 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-4">Répartition par canal</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">In-app</span>
                <span className="text-sm font-medium">450 (40%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '40%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Email</span>
                <span className="text-sm font-medium">350 (31%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '31%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">WhatsApp</span>
                <span className="text-sm font-medium">220 (19%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '19%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Chat</span>
                <span className="text-sm font-medium">115 (10%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Priorités */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold mb-4">Répartition par priorité</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-3xl font-bold text-red-600">8</p>
            <p className="text-sm text-gray-600 mt-1">Urgente</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-3xl font-bold text-orange-600">15</p>
            <p className="text-sm text-gray-600 mt-1">Haute</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">32</p>
            <p className="text-sm text-gray-600 mt-1">Moyenne</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-gray-600">13</p>
            <p className="text-sm text-gray-600 mt-1">Basse</p>
          </div>
        </div>
      </div>
    </div>
  )
}
