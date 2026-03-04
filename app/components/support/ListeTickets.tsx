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

interface ListeTicketsProps {
  tickets: Ticket[]
  onSelectTicket: (ticket: Ticket) => void
}

export default function ListeTickets({ tickets, onSelectTicket }: ListeTicketsProps) {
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
        <h2 className="text-2xl font-bold text-gray-900">Liste des tickets</h2>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
          Nouveau ticket
        </button>
      </div>

      {/* Filtres rapides */}
      <div className="flex gap-4">
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>Tous les statuts</option>
          <option>Ouvert</option>
          <option>En cours</option>
          <option>Résolu</option>
          <option>Fermé</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>Toutes les priorités</option>
          <option>Urgente</option>
          <option>Haute</option>
          <option>Moyenne</option>
          <option>Basse</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>Tous les canaux</option>
          <option>Chat</option>
          <option>WhatsApp</option>
          <option>Email</option>
          <option>In-app</option>
        </select>
      </div>

      {/* Table des tickets */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Titre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Utilisateur
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priorité
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Canal
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dernière MAJ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {ticket.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {ticket.titre}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {ticket.utilisateur}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatutBadge(ticket.statut)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPrioritéBadge(ticket.priorité)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {getCanalIcon(ticket.canal)}
                    <span className="text-sm text-gray-600">{ticket.canal}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {ticket.derniereMiseAJour}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button
                    onClick={() => onSelectTicket(ticket)}
                    className="text-purple-600 hover:text-purple-900"
                  >
                    Voir détails
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
