import React from 'react'
import { XCircle } from 'lucide-react'

export default function ChatEnDirect() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Chat en direct</h2>
      <div className="grid grid-cols-3 gap-6">
        {/* Liste des conversations actives */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold">Conversations actives (3)</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 hover:bg-gray-50 cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-sm">Client {i}</p>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
                <p className="text-xs text-gray-500 truncate">Dernier message...</p>
                <p className="text-xs text-gray-400 mt-1">Il y a 2 min</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fenêtre de chat */}
        <div className="col-span-2 bg-white rounded-lg shadow flex flex-col h-[600px]">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm">
                  C1
                </div>
                <div>
                  <p className="font-semibold text-sm">Client 1</p>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    En ligne
                  </p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                <p className="text-sm">Bonjour, j'ai besoin d'aide</p>
                <p className="text-xs text-gray-500 mt-1">10:30</p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-purple-600 text-white rounded-lg p-3 max-w-xs">
                <p className="text-sm">Bonjour ! Comment puis-je vous aider ?</p>
                <p className="text-xs text-purple-200 mt-1">10:31</p>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tapez votre message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Envoyer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
