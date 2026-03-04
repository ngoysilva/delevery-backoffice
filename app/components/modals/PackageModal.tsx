'use client';

import Modal from './Modal';
import { Package } from '@/app/types';

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (packageData: Omit<Package, 'id'>) => void;
  initialData?: Package;
}

export default function PackageModal({ isOpen, onClose, onSubmit, initialData }: PackageModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implémenter la logique de soumission du formulaire
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Modifier le forfait' : 'Créer un forfait'}>
      <form onSubmit={handleSubmit}>
        <p className="text-gray-600 mb-4">
          Formulaire de création/modification de forfait à implémenter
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
            {initialData ? 'Modifier' : 'Créer'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
