'use client';

import Modal from './Modal';
import { Tax } from '@/app/types';

interface TaxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tax: Omit<Tax, 'id'>) => void;
  initialData?: Tax;
}

export default function TaxModal({ isOpen, onClose, onSubmit, initialData }: TaxModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implémenter la logique de soumission du formulaire
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ajouter une taxe">
      <form onSubmit={handleSubmit}>
        <p className="text-gray-600 mb-4">
          Formulaire d&apos;ajout de taxe à implémenter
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
