import React from 'react'
import { MessageSquare, Mail, Phone, MessageCircleIcon } from 'lucide-react'

type TicketStatus = 'ouvert' | 'en_cours' | 'résolu' | 'fermé'
type TicketPriority = 'basse' | 'moyenne' | 'haute' | 'urgente'
type TicketChannel = 'chat' | 'whatsapp' | 'email' | 'in-app'

interface Ticket {
  id: string
  titre: string
  statut: TicketStatus
  priorité: TicketPriority
  canal: TicketChannel
  utilisateur: string
  dateCreation: string
  derniereMiseAJour: string
  assignéÀ?: string
}

interface Message {
  id: string
  auteur: string
  contenu: string
  date: string
  type: 'client' | 'admin'
}

interface DetailTicketProps {
  ticket: Ticket
  messages: Message[]
  onBack: () => void
}

export default function DetailTicket({ ticket, messages, onBack }: DetailTicketProps) {
  const getStatutBadge = (statut: TicketStatus) => {
    const styles = {
      ouvert: 'bg-blue-100 text-blue-800',
      en_cours: 'bg-yellow-100 text-yellow-800',
      résolu: 'bg-green-100 text-green-800',
      fermé: 'bg-gray-100 text-gray-800',
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[statut]}`}>
        {statut.replace('_', ' ')}
      </span>
    )
  }

  const getPrioritéBadge = (priorité: TicketPriority) => {
    const styles = {
      basse: 'bg-gray-100 text-gray-600',
      moyenne: 'bg-blue-100 text-blue-600',
      haute: 'bg-orange-100 text-orange-600',
      urgente: 'bg-red-100 text-red-600',
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[priorité]}`}>
        {priorité}
      </span>
    )
  }

  const getCanalIcon = (canal: TicketChannel) => {
    const icons = {
      chat: <MessageSquare className="w-4 h-4" />,
      whatsapp: <Phone className="w-4 h-4" />,
      email: <Mail className="w-4 h-4" />,
      'in-app': <MessageCircleIcon className="w-4 h-4" />,
    }
    return icons[canal]
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="text-purple-600 hover:text-purple-900"
        >
          ← Retour à la liste
        </button>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Assigner
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            Résoudre
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{ticket.titre}</h2>
              <p className="text-sm text-gray-500 mt-1">Ticket {ticket.id}</p>
            </div>
            <div className="flex gap-2">
              {getStatutBadge(ticket.statut)}
              {getPrioritéBadge(ticket.priorité)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200">
            <div>
              <p className="text-sm text-gray-500">Utilisateur</p>
              <p className="font-medium">{ticket.utilisateur}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Canal</p>
              <div className="flex items-center gap-2">
                {getCanalIcon(ticket.canal)}
                <p className="font-medium">{ticket.canal}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date de création</p>
              <p className="font-medium">{ticket.dateCreation}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Assigné à</p>
              <p className="font-medium">{ticket.assignéÀ || 'Non assigné'}</p>
            </div>
          </div>

          {/* Historique des messages */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Historique des messages</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'client' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-lg rounded-lg p-4 ${
                      message.type === 'client'
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-purple-600 text-white'
                    }`}
                  >
                    <p className="text-sm font-medium mb-1">{message.auteur}</p>
                    <p className="text-sm">{message.contenu}</p>
                    <p className={`text-xs mt-2 ${message.type === 'client' ? 'text-gray-500' : 'text-purple-200'}`}>
                      {message.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Zone de réponse */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tapez votre réponse..."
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
