'use client';

import Modal from './Modal';
import { ExchangeRate } from '@/app/types';

interface ExchangeRateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rate: Omit<ExchangeRate, 'id'>) => void;
  initialData?: ExchangeRate;
}

export default function ExchangeRateModal({ isOpen, onClose, onSubmit, initialData }: ExchangeRateModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implémenter la logique de soumission du formulaire
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ajouter un taux de change">
      <form onSubmit={handleSubmit}>
        <p className="text-gray-600 mb-4">
          Formulaire d&apos;ajout de taux de change à implémenter
        </p>

        <div className="space-y-4 mb-6">
          {/* TODO: Ajouter les champs du formulaire */}
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
          >
            Annuler
          </button>
          <button 
            type="submit"
            className="px-4 py-2 bg-[#101936] text-white rounded-lg hover:bg-[#0F1730] font-semibold"
          >
            Ajouter
          </button>
        </div>
      </form>
    </Modal>
  );
}
